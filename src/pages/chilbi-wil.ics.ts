import { naechsteChilbi as c } from '../data/chilbi';
const tag = (iso: string, plus = 0) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + plus);
  return d.toISOString().slice(0, 10).replaceAll('-', '');
};
// DTEND ist bei ganztägigen Terminen exklusiv, darum ein Tag mehr.
export const GET = () =>
  new Response(
    ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Chilbiverein Wil//chilbi-wil.ch//DE', 'BEGIN:VEVENT',
      `UID:chilbi-${c.jahr}@chilbi-wil.ch`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
      `DTSTART;VALUE=DATE:${tag(c.von)}`, `DTEND;VALUE=DATE:${tag(c.bis, 1)}`,
      `SUMMARY:Chilbi Wil ${c.jahr}`, 'LOCATION:Dorfkern\\, 8196 Wil ZH', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n'),
    { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } },
  );
