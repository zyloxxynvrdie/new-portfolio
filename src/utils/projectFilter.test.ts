import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/portfolioData';
import {
  filterProjects,
  filterProjectsByCategory,
  getAdjacentProject,
  getProjectCountForTech,
  getProjectStatusLabel,
} from './projectFilter';

test('filterProjectsByCategory returns all projects when filter is all', () => {
  const result = filterProjectsByCategory(PROJECTS, 'all');
  assert.equal(result.length, 5);
});

test('filterProjectsByCategory filters Hosting, Web App, and Concept accurately', () => {
  const hosting = filterProjectsByCategory(PROJECTS, 'Hosting');
  const webApp = filterProjectsByCategory(PROJECTS, 'Web App');
  const concepts = filterProjectsByCategory(PROJECTS, 'Concept');

  assert.deepEqual(
    hosting.map((p) => p.id),
    ['flaggerhost'],
  );
  assert.deepEqual(
    webApp.map((p) => p.id),
    ['astrixra'],
  );
  assert.deepEqual(
    concepts.map((p) => p.id),
    ['flagger-esports-manager', 'pasalpage', 'pixelclips-ai'],
  );
});

test('filterProjects supports search query and tech stack filtering together', () => {
  const postgresProjects = filterProjects(PROJECTS, {
    category: 'all',
    tech: 'PostgreSQL',
  });
  assert.deepEqual(
    postgresProjects.map((p) => p.id),
    ['astrixra', 'flagger-esports-manager'],
  );

  const searchResult = filterProjects(PROJECTS, {
    category: 'Concept',
    query: 'Nepal',
  });
  assert.deepEqual(
    searchResult.map((p) => p.id),
    ['pasalpage'],
  );
});

test('getAdjacentProject wraps cleanly across prev and next', () => {
  const next = getAdjacentProject(PROJECTS, 'flaggerhost', 'next');
  const prev = getAdjacentProject(PROJECTS, 'flaggerhost', 'prev');
  assert.equal(next?.id, 'astrixra');
  assert.equal(prev?.id, 'pixelclips-ai');
});

test('getProjectCountForTech counts matching projects accurately', () => {
  assert.equal(getProjectCountForTech(PROJECTS, 'PHP'), 2);
  assert.equal(getProjectCountForTech(PROJECTS, 'VS Code'), 0);
});

test('getProjectStatusLabel formats statuses clearly', () => {
  assert.equal(getProjectStatusLabel('ongoing'), 'Ongoing Project');
  assert.equal(getProjectStatusLabel('concept'), 'Concept');
  assert.equal(getProjectStatusLabel('completed'), 'Completed');
});
