import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import ServiceCenterContent from '@/components/service-center/ServiceCenterContent';
import ServiceCenterLink from '@/components/service-center/ServiceCenterLink';
import { getServiceRequestType, servicePreviewHref, SERVICE_REQUEST_TYPES, SERVICE_CENTER_PREVIEW } from '@/lib/service-center-preview';

describe('Centru Service preview', () => {
  it('uses one local, deterministic route for all eight types', () => {
    assert.equal(SERVICE_REQUEST_TYPES.length, 8);
    assert.equal(new Set(SERVICE_REQUEST_TYPES.map(t => t.id)).size, 8);
    assert.equal(getServiceRequestType('invalid').id, 'sesizare');
    assert.equal(getServiceRequestType(['garantie']).id, 'sesizare');
    for (const t of SERVICE_REQUEST_TYPES) {
      assert.equal(getServiceRequestType(t.id).id, t.id);
      assert.equal(servicePreviewHref(t.id), '/centru-service?tip=' + t.id + '#formular');
    }
  });

  it('shows selected warranty category and no form, upload or live submit', () => {
    const html = renderToStaticMarkup(<ServiceCenterContent type="garantie" holiday={true} />);
    assert.match(html, /Tip selectat: Reparații în garanție/);
    assert.match(html, /fără serie, factură sau certificat/);
    assert.match(html, /Trimitere indisponibilă în preview/);
    assert.doesNotMatch(html, /<(form|input|textarea|select)(\s|>)/i);
    assert.match(html, /<button[^>]*type="button"[^>]*disabled/);
    assert.match(html, /nu înseamnă acceptarea garanției/);
    assert.match(html, /Urgențe: /);
    for (const t of SERVICE_REQUEST_TYPES) assert.ok(html.includes(servicePreviewHref(t.id).replace('&', '&amp;')));
  });

  it('adapts the company example without real contact information or case lookup', () => {
    const html = renderToStaticMarkup(<ServiceCenterContent type="contract" holiday={false} />);
    assert.match(html, /Tip selectat: Contracte de mentenanță pentru companii/);
    assert.match(html, /Companie demonstrativă/);
    assert.match(html, /client@example.invalid/);
    assert.match(html, /Urmărește solicitarea ta/);
    assert.match(html, /nu există căutare/i);
    assert.doesNotMatch(html, /<(form|input|textarea|select)(\s|>)/i);
    assert.doesNotMatch(html, /Urgențe: /);
  });

  it('keeps new entry links gated by the preview flag', () => {
    const html = renderToStaticMarkup(<ServiceCenterLink compact type="sesizare" />);
    if (SERVICE_CENTER_PREVIEW) assert.match(html, /centru-service\?tip=sesizare#formular/);
    else assert.equal(html, '');
    const page = readFileSync('src/app/centru-service/page.tsx','utf8');
    assert.match(page, /if \(!SERVICE_CENTER_PREVIEW\) notFound\(\)/);
    assert.match(page, /index: false, follow: false/);
  });
});
