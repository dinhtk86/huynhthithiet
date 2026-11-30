import { tlhdcTextbook } from './tlhdc.js';
import { tlhqlTextbook } from './tlhql.js';
import { tlkhTextbook } from './tlkh.js';
import { ddkdTextbook } from './ddkd.js';

export { tlhdcTextbook, tlhqlTextbook, tlkhTextbook, ddkdTextbook };

export const textbooksByCourse = {
  tlhdc: tlhdcTextbook,
  tlhql: tlhqlTextbook,
  tlkh: tlkhTextbook,
  ddkd: ddkdTextbook
};

export const getCourseTextbook = (courseId) => {
  return textbooksByCourse[courseId] || null;
};
