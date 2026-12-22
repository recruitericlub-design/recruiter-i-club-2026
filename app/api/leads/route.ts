import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { dbQuery } from '@/lib/db';
import { notifyLeadToTelegram } from '@/lib/telegram';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Honeypot anti-spam: the hidden "website" field is invisible to humans.
    // Bots fill it: silently return success without touching the CRM so
    // attackers can't tell they were filtered.
    if (data.website && String(data.website).trim() !== '') {
      return NextResponse.json({ success: true });
    }

    const leadRecord = {
      id: `LEAD-${Date.now()}`,
      name: data.name || 'Не вказано',
      phone: data.phone || 'Не вказано',
      company: data.company || 'Не вказано',
      messenger: data.preferredContact || data.messenger || '',
      handle: data.handle || '',
      industry: data.profession || data.specialization || data.industry || 'Не вказано',
      workersNeeded: data.workersNeeded || data.headcount || '',
      country: data.country || '',
      city: data.city || '',
      desiredStart: data.desiredStart || '',
      email: data.email || '',
      candidateName: data.candidateName || '',
      calculatorSummary: data.calculatorSummary || '',
      consent: data.consent === true,
      page: data.page || '',
      currentExpenses: data.currentExpenses || '',
      source: data.source || 'ai_workforce_audit',
      ip: request.headers.get('x-forwarded-for') || '127.0.0.1',
      createdAt: new Date().toISOString(),
      status: data.stage === 2 ? 'READY_DETAILED' : 'NEW_STAGE1_SAVED',
      stage: data.stage === 2 ? 2 : 1,
      salaryOffer: data.salaryOffer || '',
      housing: data.housing || '',
      peoplePerRoom: data.peoplePerRoom || '',
      schedule: data.schedule || '',
      // Partner agency funnel, kept separate from employer leads.
      agencyWebsite: data.agencyWebsite || '',
      timelines: data.timelines || '',
      comment: data.comment || '',
      subject: data.subject || (data.source === 'partner-agency' ? '[partner-agency] Partner agency application' : '')
    };

    const parsedHeadcount = parseInt(String(data.headcount || data.workersNeeded || '').replace(/\D/g, '')) || 0;
    const cleanPhone = String(leadRecord.phone).replace(/[^\d+]/g, '');

    // 1. Persistent Storage in Neon PostgreSQL CRM
    try {
      // Find or create Company record
      let companyId: string | null = null;
      if (leadRecord.company && leadRecord.company !== 'Не вказано') {
        const compRes = await dbQuery(
          `SELECT id FROM "Company" WHERE name ILIKE $1 AND "isDeleted" = false LIMIT 1`,
          [leadRecord.company]
        );
        if (compRes.rows.length > 0) {
          companyId = compRes.rows[0].id;
        } else {
          const newComp = await dbQuery(
            `INSERT INTO "Company" (id, name, phone, "createdAt", "updatedAt", "isDeleted")
             VALUES (gen_random_uuid(), $1, $2, NOW(), NOW(), false) RETURNING id`,
            [leadRecord.company, cleanPhone]
          );
          companyId = newComp.rows[0]?.id;
        }
      }

      // Find or create B2B Contact (guard empty phone when partner gives email only)
      let contactId: string | null = null;
      if (cleanPhone.length >= 6) {
        const contactRes = await dbQuery(
          `SELECT id FROM "Contact" WHERE phone LIKE $1 AND "isDeleted" = false LIMIT 1`,
          [`%${cleanPhone.slice(-9)}%`]
        );
        if (contactRes.rows.length > 0) {
          contactId = contactRes.rows[0].id;
        }
      }
      if (!contactId) {
        const newContact = await dbQuery(
          `INSERT INTO "Contact" (id, name, phone, type, "companyId", bio, "createdAt", "updatedAt", "isDeleted")
           VALUES (gen_random_uuid(), $1, $2, 'b2b_contact', $3, $4, NOW(), NOW(), false) RETURNING id`,
          [
            leadRecord.name,
            cleanPhone || leadRecord.email || '',
            companyId,
            `Джерело ліда: ${leadRecord.source} | Професія: ${leadRecord.industry} | Місто: ${leadRecord.city || 'не вказано'} | Зручний зв'язок: ${leadRecord.messenger || 'не вказано'}${leadRecord.email ? ` | Email: ${leadRecord.email}` : ''}`
          ]
        );
        contactId = newContact.rows[0]?.id;
      }

      // Create Deal in default Pipeline
      const pipeRes = await dbQuery(`SELECT id FROM "Pipeline" WHERE "isDefault" = true LIMIT 1`);
      const pipeId = pipeRes.rows[0]?.id;
      let stageId = null;
      if (pipeId) {
        const stageRes = await dbQuery(`SELECT id FROM "Stage" WHERE "pipelineId" = $1 ORDER BY "sortOrder" ASC LIMIT 1`, [pipeId]);
        stageId = stageRes.rows[0]?.id;
      }

      const responsible = await dbQuery(`SELECT id FROM "User" WHERE "isDeleted" = false LIMIT 1`);
      const responsibleId = responsible.rows[0]?.id;
      let savedDealId: string | null = null;
      const incomingDealId = String(data.dealId || data.leadId || '');
      if (leadRecord.stage === 2 && /^[0-9a-f-]{36}$/i.test(incomingDealId)) {
        const existing = await dbQuery(`SELECT "customFields" FROM "Deal" WHERE id = $1 LIMIT 1`, [incomingDealId]);
        if (existing.rows.length > 0) {
          let prev: Record<string, unknown> = {};
          const rawPrev = existing.rows[0].customFields;
          if (typeof rawPrev === 'string' && rawPrev.trim()) {
            try {
              prev = JSON.parse(rawPrev);
            } catch {
              prev = {};
            }
          } else if (rawPrev && typeof rawPrev === 'object') {
            prev = rawPrev;
          }
          await dbQuery(`UPDATE "Deal" SET "customFields" = $2, "updatedAt" = NOW() WHERE id = $1`, [
            incomingDealId,
            JSON.stringify({
              ...prev,
              stage: 2,
              readiness: 'READY_DETAILED',
              ...(leadRecord.industry && leadRecord.industry !== 'Не вказано' ? { industry: leadRecord.industry } : {}),
              ...(leadRecord.workersNeeded ? { workersNeeded: leadRecord.workersNeeded } : {}),
              ...(leadRecord.timelines ? { timelines: leadRecord.timelines } : {}),
              ...(leadRecord.agencyWebsite ? { agencyWebsite: leadRecord.agencyWebsite } : {}),
              ...(leadRecord.comment ? { comment: leadRecord.comment } : {}),
              ...(leadRecord.salaryOffer ? { salaryOffer: leadRecord.salaryOffer } : {}),
              ...(leadRecord.housing ? { housing: leadRecord.housing } : {}),
              ...(leadRecord.peoplePerRoom ? { peoplePerRoom: leadRecord.peoplePerRoom } : {}),
              ...(leadRecord.schedule ? { schedule: leadRecord.schedule } : {}),
              ...(leadRecord.desiredStart ? { desiredStart: leadRecord.desiredStart } : {}),
            }),
          ]);
          savedDealId = incomingDealId;
        }
      }

      if (!savedDealId && pipeId && stageId) {
        const dealRes = await dbQuery(
          `INSERT INTO "Deal" (id, title, budget, "pipelineId", "stageId", "companyId", "contactId", "responsibleId", "createdAt", "updatedAt", "isDeleted", "customFields")
           VALUES (gen_random_uuid(), $1, 0, $2, $3, $4, $5, $6, NOW(), NOW(), false, $7) RETURNING id`,
          [
            leadRecord.source === 'partner-agency' ? `[partner-agency] ${leadRecord.company} (${leadRecord.country})` : `Заявка з сайту: ${leadRecord.name} (${leadRecord.company}) [${leadRecord.workersNeeded} робітників]`,
            pipeId,
            stageId,
            companyId,
            contactId,
            responsibleId,
            JSON.stringify({
              source: leadRecord.source,
              workersNeeded: leadRecord.workersNeeded,
              industry: leadRecord.industry,
              country: leadRecord.country,
              city: leadRecord.city,
              desiredStart: leadRecord.desiredStart,
              preferredContact: leadRecord.messenger,
              email: leadRecord.email,
              candidateName: leadRecord.candidateName,
              calculatorSummary: leadRecord.calculatorSummary,
              consent: leadRecord.consent,
              page: leadRecord.page,
              ip: leadRecord.ip,
              stage: leadRecord.stage,
              readiness: leadRecord.status,
              salaryOffer: leadRecord.salaryOffer,
              housing: leadRecord.housing,
              peoplePerRoom: leadRecord.peoplePerRoom,
              schedule: leadRecord.schedule,
              agencyWebsite: leadRecord.agencyWebsite,
              timelines: leadRecord.timelines,
              comment: leadRecord.comment,
              subject: leadRecord.subject
            })
          ]
        );
        savedDealId = dealRes.rows[0]?.id || null;
      }
      (leadRecord as unknown as { dealId?: string }).dealId = savedDealId || undefined;
      console.log(`[Neon DB Lead Persisted] ID: ${leadRecord.id} | Phone: ${cleanPhone}`);
    } catch (dbErr) {
      console.warn('[Neon DB Lead Save Warning]:', dbErr);
    }

    // 2. Forward to official CRM Webhook gateway (Non-blocking with 5s timeout)
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);
      fetch('https://online-crm.onrender.com/api/webhooks/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          leadId: data.leadId || leadRecord.id,
          dealId: (leadRecord as unknown as { dealId?: string }).dealId || data.dealId || '',
          stage: leadRecord.stage,
          source: leadRecord.source,
          name: leadRecord.name,
          phone: cleanPhone,
          email: data.email || '',
          company: leadRecord.company,
          headcount: parsedHeadcount,
          message: data.message || [
            `Професія: ${leadRecord.industry}`,
            leadRecord.workersNeeded ? `Кількість: ${leadRecord.workersNeeded}` : '',
            leadRecord.country ? `Країна: ${leadRecord.country}` : '',
            leadRecord.city ? `Місто: ${leadRecord.city}` : '',
            leadRecord.desiredStart ? `Бажана дата виходу: ${leadRecord.desiredStart}` : '',
            leadRecord.messenger ? `Зручний зв'язок: ${leadRecord.messenger}` : '',
            leadRecord.candidateName ? `Кандидат: ${leadRecord.candidateName}` : '',
            leadRecord.calculatorSummary || '',
            leadRecord.stage === 2 ? `Етап 2: зарплата ${leadRecord.salaryOffer || 'не вказано'}, житло ${leadRecord.housing || 'не вказано'}, людей у кімнаті ${leadRecord.peoplePerRoom || 'не вказано'}, графік ${leadRecord.schedule || 'не вказано'}` : 'Етап 1 збережено, деталі другого кроку ще не заповнені',
            `Джерело: ${leadRecord.source}`,
          ].filter(Boolean).join('. '),
          subject: leadRecord.subject || undefined,
          utm_source: data.utm_source || (leadRecord.source === 'partner-agency' ? 'partner-agency' : 'Next.js API Gateway'),
          utm_campaign: data.utm_campaign || 'B2B Recruitment 2026',
          utm_medium: data.utm_medium || 'website_lead'
        })
      }).then(() => clearTimeout(timeoutId)).catch(() => clearTimeout(timeoutId));
    } catch (crmErr) {
      console.error('[CRM Webhook Forward Error]:', crmErr);
    }

    // 3. Instant Telegram bot notification (awaited safely so Vercel serverless never kills it mid-flight)
    try {
      await notifyLeadToTelegram({
        kind: leadRecord.source === 'partner-agency' ? 'partner' : 'employer',
        stage: leadRecord.stage === 2 ? 2 : 1,
        leadId: leadRecord.id,
        dealId: (leadRecord as unknown as { dealId?: string }).dealId || String(data.dealId || ''),
        company: leadRecord.company !== 'Не вказано' ? leadRecord.company : undefined,
        name: leadRecord.name !== 'Не вказано' ? leadRecord.name : undefined,
        phone: leadRecord.phone !== 'Не вказано' ? leadRecord.phone : undefined,
        email: leadRecord.email || undefined,
        profession: leadRecord.industry !== 'Не вказано' ? leadRecord.industry : undefined,
        workersNeeded: leadRecord.workersNeeded || undefined,
        country: leadRecord.country || undefined,
        city: leadRecord.city || undefined,
        desiredStart: leadRecord.desiredStart || undefined,
        preferredContact: leadRecord.messenger || undefined,
        page: leadRecord.page || undefined,
        source: leadRecord.source || undefined,
        calculatorSummary: leadRecord.calculatorSummary || undefined,
        candidateName: leadRecord.candidateName || undefined,
        salaryOffer: leadRecord.salaryOffer || undefined,
        housing: leadRecord.housing || undefined,
        peoplePerRoom: leadRecord.peoplePerRoom || undefined,
        schedule: leadRecord.schedule || undefined,
        timelines: leadRecord.timelines || undefined,
        agencyWebsite: leadRecord.agencyWebsite || undefined,
        comment: leadRecord.comment || undefined,
      });
    } catch (tgErr) {
      console.warn('[Telegram Lead Notify Warning]:', (tgErr as Error)?.message);
    }

    return NextResponse.json({
      success: true,
      leadId: leadRecord.id,
      dealId: (leadRecord as unknown as { dealId?: string }).dealId || '',
      stage: leadRecord.stage,
      readiness: leadRecord.status,
      message: 'Заявку успішно збережено в системі Recruiter I Club',
      founderAssigned: 'Роман Яновський & Станіслав Лухменко',
      telegramLink: `https://t.me/RecruiterIClub?text=${encodeURIComponent(`Доброго дня! Я щойно зробив запит для компанії ${leadRecord.company || ''} (${leadRecord.workersNeeded} працівників). Номер заявки: ${leadRecord.id}`)}`,
      whatsappLink: `https://wa.me/380739475324?text=${encodeURIComponent(`Доброго дня! Я щодо розрахунку найму працівників для ${leadRecord.company || ''}. Заявка ${leadRecord.id}`)}`
    });

  } catch (err: unknown) {
    console.error('Error processing lead:', err);
    return NextResponse.json({ success: false, error: 'Помилка збереження заявки' }, { status: 500 });
  }
}

// 3. SECURED GET ROUTE (Protected against data leaks)
export async function GET(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const secret = process.env.CRM_INTERNAL_SECRET;
  
  if (!secret || !authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json(
      { error: 'Unauthorized: Access restricted to authenticated internal services' }, 
      { status: 401 }
    );
  }

  const token = authHeader.substring(7);
  const tokenBuf = Buffer.from(token);
  const secretBuf = Buffer.from(secret);
  if (tokenBuf.length !== secretBuf.length || !crypto.timingSafeEqual(tokenBuf, secretBuf)) {
    return NextResponse.json(
      { error: 'Unauthorized: Access restricted to authenticated internal services' }, 
      { status: 401 }
    );
  }

  try {
    const deals = await dbQuery(`
      SELECT d.id, d.title, d."createdAt", c.name as contact_name, c.phone, co.name as company_name
      FROM "Deal" d
      LEFT JOIN "Contact" c ON d."contactId" = c.id
      LEFT JOIN "Company" co ON d."companyId" = co.id
      WHERE d."isDeleted" = false
      ORDER BY d."createdAt" DESC
      LIMIT 100
    `);
    return NextResponse.json({ success: true, count: deals.rowCount, leads: deals.rows });
  } catch (err) {
    return NextResponse.json({ error: 'Database query failed' }, { status: 500 });
  }
}
