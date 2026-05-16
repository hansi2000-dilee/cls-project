import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import { mkdir, readFile, writeFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);
const notificationEmails = (process.env.LEAD_NOTIFICATION_EMAIL || 'ceylonleadssystem@gmail.com')
  .split(',')
  .map((email) => email.trim())
  .filter((email) => email);
const useMongo = Boolean(process.env.MONGODB_URI);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, 'data');
const leadsFilePath = path.join(dataDir, 'leads.json');
const counterFilePath = path.join(dataDir, 'counter.json');

app.use(cors({ origin: true }));
app.use(express.json({ limit: '1mb' }));

const leadSchema = new mongoose.Schema(
  {
    leadId: { type: String, required: true, unique: true, index: true },
    customerName: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: String, required: true },
    district: { type: String, required: true },
    selectedProduct: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    skinConcern: { type: String, required: true },
    additionalNotes: { type: String, default: '' },
    leadSource: { type: String, required: true, default: 'Website Lead Form' },
    leadStatus: { type: String, required: true, default: 'New Lead' },
    submissionDate: { type: Date, required: true, default: Date.now },
  },
  { timestamps: true }
);

const counterSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    seq: { type: Number, default: 0 },
  },
  { versionKey: false }
);

const Lead = useMongo ? mongoose.model('Lead', leadSchema) : null;
const Counter = useMongo ? mongoose.model('Counter', counterSchema) : null;

function normalizeLeadId(leadId) {
  return `CLS-${String(leadId).padStart(4, '0')}`;
}

function validationError(message, errors = []) {
  return { success: false, message, errors };
}

function parseLeadBody(body = {}) {
  const customerName = String(body.customerName || '').trim();
  const phoneNumber = String(body.phoneNumber || '').trim();
  const email = String(body.email || '').trim();
  const address = String(body.address || '').trim();
  const district = String(body.district || '').trim();
  const selectedProduct = String(body.selectedProduct || '').trim();
  const quantity = Number(body.quantity);
  const skinConcern = String(body.skinConcern || '').trim();
  const additionalNotes = String(body.additionalNotes || '').trim();
  const leadSource = String(body.leadSource || 'Website Lead Form').trim();

  const errors = [];

  if (!customerName) errors.push({ field: 'customerName', message: 'Full Name is required.' });
  if (!phoneNumber || !/^\+?[0-9()\-\s]{7,20}$/.test(phoneNumber)) {
    errors.push({ field: 'phoneNumber', message: 'Enter a valid phone number.' });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push({ field: 'email', message: 'Enter a valid email address.' });
  }
  if (!address) errors.push({ field: 'address', message: 'Address is required.' });
  if (!district) errors.push({ field: 'district', message: 'District is required.' });
  if (!selectedProduct) errors.push({ field: 'selectedProduct', message: 'Selected Product is required.' });
  if (!Number.isInteger(quantity) || quantity < 1) {
    errors.push({ field: 'quantity', message: 'Quantity must be at least 1.' });
  }
  if (!skinConcern) errors.push({ field: 'skinConcern', message: 'Skin Concern is required.' });

  return {
    errors,
    payload: {
      customerName,
      phoneNumber,
      email,
      address,
      district,
      selectedProduct,
      quantity,
      skinConcern,
      additionalNotes,
      leadSource,
    },
  };
}

async function getNextLeadId() {
  if (!useMongo) {
    await ensureDataFiles();
    const counter = await readJson(counterFilePath, { seq: 0 });
    counter.seq += 1;
    await writeJson(counterFilePath, counter);
    return normalizeLeadId(counter.seq);
  }

  const counter = await Counter.findByIdAndUpdate(
    { _id: 'leadId' },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  return normalizeLeadId(counter.seq);
}

function createMailTransport() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const secure = String(process.env.SMTP_SECURE || 'false') === 'true';

  if (host && user && pass) {
    return nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT || 587),
      secure,
      auth: { user, pass },
    });
  }

  return nodemailer.createTransport({
    streamTransport: true,
    newline: 'unix',
    buffer: true,
  });
}

function formatLeadMail(lead) {
  const formattedDate = new Date(lead.submissionDate).toLocaleString('en-LK', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const rows = [
    ['Lead ID', lead.leadId],
    ['Customer Name', lead.customerName],
    ['Phone', lead.phoneNumber],
    ['Address', lead.address],
    ['Product', lead.selectedProduct],
    ['Quantity', String(lead.quantity)],
    ['Skin Concern', lead.skinConcern],
    ['Date', formattedDate],
    ['Status', lead.leadStatus],
  ]
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #ece8df;font-weight:600;color:#1f2937;background:#faf9f6;white-space:nowrap;">${label}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #ece8df;color:#374151;">${value}</td>
        </tr>`
    )
    .join('');

  return {
    subject: 'New Skincare Lead Received',
    text: [
      'New Skincare Lead Received',
      `Lead ID: ${lead.leadId}`,
      `Customer Name: ${lead.customerName}`,
      `Phone: ${lead.phoneNumber}`,
      `Address: ${lead.address}`,
      `Product: ${lead.selectedProduct}`,
      `Quantity: ${lead.quantity}`,
      `Skin Concern: ${lead.skinConcern}`,
      `Date: ${formattedDate}`,
      `Status: ${lead.leadStatus}`,
    ].join('\n'),
    html: `
      <div style="font-family:Inter,Arial,sans-serif;background:#f8f6f1;padding:24px;">
        <div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #e9e4d9;border-radius:16px;overflow:hidden;box-shadow:0 12px 36px rgba(0,0,0,0.06);">
          <div style="background:linear-gradient(135deg,#2d2d2b,#5b5b42);padding:28px 32px;color:#fff;">
            <div style="font-size:12px;letter-spacing:0.24em;text-transform:uppercase;opacity:0.8;">Ceylon Skin</div>
            <h1 style="margin:8px 0 0;font-family:'Cormorant Garamond',Georgia,serif;font-size:34px;line-height:1.1;">New Skincare Lead Received</h1>
          </div>
          <div style="padding:28px 32px;">
            <p style="margin:0 0 18px;color:#374151;line-height:1.6;">A new customer inquiry has been submitted through the lead form. The details are below.</p>
            <table role="presentation" style="width:100%;border-collapse:collapse;border:1px solid #ece8df;border-radius:12px;overflow:hidden;">
              ${rows}
            </table>
          </div>
        </div>
      </div>
    `,
  };
}

async function sendNotificationEmail(lead) {
  const transporter = createMailTransport();
  const message = formatLeadMail(lead);
  for (const email of notificationEmails) {
    await transporter.sendMail({
      from: process.env.SMTP_USER || 'no-reply@ceylonskin.local',
      to: email,
      subject: message.subject,
      text: message.text,
      html: message.html,
    });
  }
}

async function ensureDataFiles() {
  await mkdir(dataDir, { recursive: true });
  try {
    await readFile(leadsFilePath, 'utf8');
  } catch {
    await writeJson(leadsFilePath, []);
  }

  try {
    await readFile(counterFilePath, 'utf8');
  } catch {
    await writeJson(counterFilePath, { seq: 0 });
  }
}

async function readJson(filePath, fallbackValue) {
  try {
    const fileContents = await readFile(filePath, 'utf8');
    return JSON.parse(fileContents);
  } catch {
    return fallbackValue;
  }
}

async function writeJson(filePath, data) {
  await writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function fileLeadFromPayload(payload) {
  return {
    id: crypto.randomUUID(),
    leadId: payload.leadId,
    customerName: payload.customerName,
    phoneNumber: payload.phoneNumber,
    email: payload.email,
    address: payload.address,
    district: payload.district,
    selectedProduct: payload.selectedProduct,
    quantity: payload.quantity,
    skinConcern: payload.skinConcern,
    additionalNotes: payload.additionalNotes,
    leadSource: payload.leadSource,
    leadStatus: 'New Lead',
    submissionDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

async function createLeadRecord(payload) {
  if (useMongo) {
    return Lead.create({
      ...payload,
      leadId: await getNextLeadId(),
      leadStatus: 'New Lead',
      submissionDate: new Date(),
    });
  }

  await ensureDataFiles();
  const leads = await readJson(leadsFilePath, []);
  const lead = fileLeadFromPayload({
    ...payload,
    leadId: await getNextLeadId(),
  });
  leads.unshift(lead);
  await writeJson(leadsFilePath, leads);
  return lead;
}

async function getAllLeadRecords() {
  if (useMongo) {
    return Lead.find().sort({ createdAt: -1 });
  }

  await ensureDataFiles();
  const leads = await readJson(leadsFilePath, []);
  return leads.sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));
}

async function findLeadRecord(identifier) {
  if (useMongo) {
    return (await Lead.findOne({ leadId: identifier })) || (await Lead.findById(identifier));
  }

  await ensureDataFiles();
  const leads = await readJson(leadsFilePath, []);
  return leads.find((lead) => lead.leadId === identifier || lead.id === identifier) || null;
}

async function updateLeadStatusRecord(identifier, leadStatus) {
  if (useMongo) {
    return (await Lead.findOneAndUpdate(
      { leadId: identifier },
      { leadStatus },
      { new: true }
    )) || (await Lead.findByIdAndUpdate(identifier, { leadStatus }, { new: true }));
  }

  await ensureDataFiles();
  const leads = await readJson(leadsFilePath, []);
  const index = leads.findIndex((lead) => lead.leadId === identifier || lead.id === identifier);
  if (index === -1) return null;

  leads[index] = {
    ...leads[index],
    leadStatus,
    updatedAt: new Date().toISOString(),
  };
  await writeJson(leadsFilePath, leads);
  return leads[index];
}

async function deleteLeadRecord(identifier) {
  if (useMongo) {
    return (await Lead.findOneAndDelete({ leadId: identifier })) || (await Lead.findByIdAndDelete(identifier));
  }

  await ensureDataFiles();
  const leads = await readJson(leadsFilePath, []);
  const index = leads.findIndex((lead) => lead.leadId === identifier || lead.id === identifier);
  if (index === -1) return null;

  const [deletedLead] = leads.splice(index, 1);
  await writeJson(leadsFilePath, leads);
  return deletedLead;
}

app.get('/health', (_req, res) => {
  res.json({ success: true, message: 'Lead API is running.' });
});

app.post('/createLead', async (req, res) => {
  try {
    const { errors, payload } = parseLeadBody(req.body);
    if (errors.length) {
      console.error('Validation errors:', errors);
      return res.status(400).json({ success: false, message: 'Validation failed.' });
    }

    const lead = await createLeadRecord(payload);

    let emailStatus = 'queued';
    try {
      await sendNotificationEmail(useMongo ? lead.toObject() : lead);
    } catch (error) {
      emailStatus = 'failed';
      console.error('Lead email notification failed:', error);
    }

    return res.status(201).json({
      success: true,
      message: 'Lead created successfully.',
      data: {
        lead,
        emailStatus,
      },
    });
  } catch (error) {
    console.error('Create lead failed:', error);
    return res.status(500).json({ success: false, message: 'Unable to create lead.' });
  }
});

app.get('/allLeads', async (_req, res) => {
  try {
    const leads = await getAllLeadRecords();
    return res.json({
      success: true,
      message: 'Leads retrieved successfully.',
      data: leads,
    });
  } catch (error) {
    console.error('Fetch all leads failed:', error);
    return res.status(500).json({ success: false, message: 'Unable to fetch leads.' });
  }
});

app.get('/lead/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const lead = await findLeadRecord(id);

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found.' });
    }

    return res.json({
      success: true,
      message: 'Lead retrieved successfully.',
      data: lead,
    });
  } catch (error) {
    console.error('Fetch lead failed:', error);
    return res.status(500).json({ success: false, message: 'Unable to fetch lead.' });
  }
});

app.put('/updateStatus', async (req, res) => {
  try {
    const leadId = String(req.body.leadId || req.body.id || '').trim();
    const leadStatus = String(req.body.leadStatus || req.body.status || '').trim();

    if (!leadId || !leadStatus) {
      return res.status(400).json(validationError('leadId and leadStatus are required.', []));
    }

    const updatedLead = await updateLeadStatusRecord(leadId, leadStatus);

    if (!updatedLead) {
      return res.status(404).json({ success: false, message: 'Lead not found.' });
    }

    return res.json({
      success: true,
      message: 'Lead status updated successfully.',
      data: updatedLead,
    });
  } catch (error) {
    console.error('Update status failed:', error);
    return res.status(500).json({ success: false, message: 'Unable to update lead status.' });
  }
});

app.delete('/lead/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedLead = await deleteLeadRecord(id);

    if (!deletedLead) {
      return res.status(404).json({ success: false, message: 'Lead not found.' });
    }

    return res.json({
      success: true,
      message: 'Lead deleted successfully.',
      data: deletedLead,
    });
  } catch (error) {
    console.error('Delete lead failed:', error);
    return res.status(500).json({ success: false, message: 'Unable to delete lead.' });
  }
});

async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI;

  if (mongoUri) {
    await mongoose.connect(mongoUri);
    return;
  }

  await ensureDataFiles();
}

async function startServer() {
  try {
    await connectDatabase();
    app.listen(port, () => {
      console.log(`Lead API running on http://localhost:${port}`);
      console.log(useMongo ? 'Storage mode: MongoDB' : 'Storage mode: local file fallback');
    });
  } catch (error) {
    console.error('Failed to start backend:', error);
    process.exit(1);
  }
}

startServer();