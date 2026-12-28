import test from 'node:test';
import assert from 'node:assert/strict';
import {demoRecord,resolveStatus,scenarioRecord,publicProjection,publicationGates,canSimulatePublication} from '../lib/qr-verification-prototype.mjs';
const now=new Date('2026-12-28T12:00:00Z');
test('current authorization expires at the exact end, without a cron job',()=>{
 assert.equal(resolveStatus(demoRecord,now),'current');
 assert.equal(resolveStatus(demoRecord,demoRecord.validity.endsAt),'expired');
 assert.equal(resolveStatus(demoRecord,'2026-11-01'),'unpublished');
});
test('suspension, withdrawal and replacement override an otherwise valid date window',()=>{
 for(const state of ['suspended','withdrawn','superseded']) assert.equal(resolveStatus(scenarioRecord(state),now),state);
 assert.equal(resolveStatus(scenarioRecord('expired'),now),'expired');
 assert.equal(resolveStatus(scenarioRecord('unpublished'),now),'unpublished');
});
test('invalid validity cannot become current',()=>{
 for(const validity of [{},{startsAt:'invalid',endsAt:'invalid'},{startsAt:'2027-01-01',endsAt:'2026-01-01'}]) assert.equal(resolveStatus({...demoRecord,validity},now),'unavailable');
});
test('public projection omits private records and unapproved metals',()=>{
 const r=structuredClone(demoRecord);r.privateReport={path:'private-report.pdf'};r.partnerContact='private@example.com';r.product.privateFormula='confidential';r.findings.profile[0].internalNote='private';
 const s=JSON.stringify(publicProjection(r));for(const value of ['private-report.pdf','private@example.com','confidential','internalNote'])assert.equal(s.includes(value),false);
 assert.equal(publicProjection(r).findings.metals,null);
 r.disclosure.findings=false;assert.equal(publicProjection(r).findings,null);
 r.published=false;assert.equal(publicProjection(r),null);
});
test('all approval gates are needed for the workflow simulation',()=>{
 const all=Object.fromEntries(publicationGates.map(([key])=>[key,true]));assert.equal(canSimulatePublication(all),true);
 for(const [key] of publicationGates)assert.equal(canSimulatePublication({...all,[key]:false}),false);
});
