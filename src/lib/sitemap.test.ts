import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRootRoute, createRoute } from '@tanstack/react-router';
import { isSitemapRouteIncluded, sitemapXML } from './sitemap';

test('only explicitly included public routes can enter the sitemap', () => {
  const root = createRootRoute({ staticData: { sitemap: false } });
  const publicPage = createRoute({ getParentRoute: () => root, path: 'about', staticData: { sitemap: true } });
  const api = createRoute({ getParentRoute: () => root, path: 'api', staticData: { sitemap: false } });
  root.addChildren([publicPage, api]);
  root.init(0);
  publicPage.init(0);
  api.init(1);
  assert.equal(isSitemapRouteIncluded(publicPage), true);
  assert.equal(isSitemapRouteIncluded(root), false);
  assert.equal(isSitemapRouteIncluded(api), false);
});

test('an excluded parent prevents its children entering the sitemap', () => {
  const root = createRootRoute({ staticData: { sitemap: false } });
  const privateSection = createRoute({ getParentRoute: () => root, path: 'internal', staticData: { sitemap: 'exclude-subtree' } });
  const child = createRoute({ getParentRoute: () => privateSection, path: 'report', staticData: { sitemap: true } });
  root.addChildren([privateSection.addChildren([child])]);
  root.init(0);
  privateSection.init(0);
  child.init(0);
  assert.equal(isSitemapRouteIncluded(child), false);
});

test('sitemap uses the public domain, removes duplicates, and omits invented dates', () => {
  const xml = sitemapXML('https://www.hpc.agency', [{ path: '/' }, { path: '/scorecard' }, { path: '/scorecard' }]);
  assert.equal((xml.match(/<url>/g) ?? []).length, 2);
  assert.ok(xml.includes('<loc>https://www.hpc.agency/scorecard</loc>'));
  assert.equal(xml.includes('<lastmod>'), false);
});

test('external addresses and hash links cannot enter the sitemap', () => {
  assert.throws(() => sitemapXML('https://www.hpc.agency', [{ path: '//external.example' }]));
  assert.throws(() => sitemapXML('https://www.hpc.agency', [{ path: '/#calculator' }]));
});