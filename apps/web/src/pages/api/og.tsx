import {ImageResponse} from 'next/og';
import type {NextRequest} from 'next/server';

import {getBricolageFont} from '../../lib/og-font';

export const config = {runtime: 'edge'};

export default function handler(req: NextRequest) {
  const {searchParams} = new URL(req.url);
  const title = searchParams.get('title') || 'MagicOffice Email Server';
  const description = searchParams.get('description') || '';

  const host = new URL(req.url).host;
  const fontData = getBricolageFont();

  const titleLength = title.length;
  const fontSize = titleLength < 35 ? 72 : titleLength < 55 ? 60 : titleLength < 75 ? 50 : 42;

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#ffffff',
          fontFamily: '"Bricolage Grotesque"',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Top row: logo + URL */}
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
            <span
              style={{
                fontSize: '26px',
                fontWeight: 800,
                color: '#171717',
                letterSpacing: '-0.03em',
              }}
            >
              MagicOffice <span style={{fontWeight: 400, color: '#737373'}}>Email Server</span>
            </span>
          </div>
          <span style={{fontSize: '15px', color: '#a3a3a3', letterSpacing: '0.01em'}}>
            {host}
          </span>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '920px'}}>
          <div
            style={{
              fontSize: `${fontSize}px`,
              fontWeight: 800,
              color: '#0a0a0a',
              lineHeight: 1.08,
              letterSpacing: '-0.04em',
            }}
          >
            {title}
          </div>
          {description ? (
            <div
              style={{
                fontSize: '22px',
                color: '#737373',
                lineHeight: 1.5,
                fontWeight: 400,
                letterSpacing: '-0.01em',
              }}
            >
              {description}
            </div>
          ) : null}
        </div>

        {/* Bottom spacer */}
        <div style={{display: 'flex'}} />
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: 'Bricolage Grotesque',
          data: fontData,
          style: 'normal',
          weight: 800,
        },
      ],
    },
  );
}
