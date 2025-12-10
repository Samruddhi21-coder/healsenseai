export function simulateDecision(payload) {
const symptoms = (payload.symptoms || '').toLowerCase();
const vitals = payload.vitals || {};
let score = 0;
if (symptoms.includes('chest pain') || symptoms.includes('breathless') || symptoms.includes('unconscious')) score += 7;
if (vitals.bp && Number(vitals.bp) < 90) score += 3;
if (vitals.spo2 && Number(vitals.spo2) < 92) score += 2;
const category = score >= 8 ? 'critical' : score >= 5 ? 'moderate' : 'low';
const resources = { icu: 2, general: 5, ventilator: 1 };
let decision = { decision: 'Waiting', reason: 'No suitable bed available - added to waiting list' };
if (category === 'critical' && resources.icu > 0) {
decision = { decision: 'ICU', bedId: `ICU-${Math.floor(Math.random() * 10) + 1}`, reason: 'Critical & ICU available' };
} else if (category === 'moderate' && resources.general > 0) {
decision = { decision: 'General', bedId: `G-${Math.floor(Math.random() * 50) + 1}`, reason: 'Moderate & general bed available' };
}
return { priorityScore: score, category, resources, ...decision };
}