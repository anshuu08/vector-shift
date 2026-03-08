import { useState, useEffect, useRef } from 'react';
import { Handle, Position } from 'reactflow';

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

function extractVariables(text) {
  const vars = new Set();
  let match;
  VARIABLE_REGEX.lastIndex = 0;
  while ((match = VARIABLE_REGEX.exec(text)) !== null) {
    vars.add(match[1]);
  }
  return Array.from(vars);
}

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);
  const [size, setSize] = useState({ width: 240, height: 'auto' });

  useEffect(() => {
    setVariables(extractVariables(text));
    if (textareaRef.current) {
      // Auto-resize width based on longest line
      const lines = text.split('\n');
      const longestLine = Math.max(...lines.map(l => l.length), 10);
      const newWidth = Math.min(Math.max(longestLine * 8 + 60, 220), 520);
      setSize({ width: newWidth });
    }
  }, [text]);

  const accentColor = '#34d399';

  return (
    <div
      style={{
        background: 'linear-gradient(145deg, #1e1e2e, #16162a)',
        border: `1.5px solid ${accentColor}55`,
        borderRadius: '14px',
        minWidth: `${size.width}px`,
        maxWidth: '520px',
        boxShadow: `0 0 0 1px ${accentColor}22, 0 8px 32px rgba(0,0,0,0.4)`,
        fontFamily: "'DM Sans', sans-serif",
        overflow: 'hidden',
        transition: 'min-width 0.2s ease',
      }}
    >
      {/* Header */}
      <div style={{
        background: `linear-gradient(90deg, ${accentColor}33, ${accentColor}11)`,
        borderBottom: `1px solid ${accentColor}44`,
        padding: '10px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}>
        <span style={{ fontSize: '16px' }}>📝</span>
        <span style={{ color: '#e2e8f0', fontWeight: 600, fontSize: '13px', letterSpacing: '0.02em' }}>
          Text
        </span>
        <span style={{
          marginLeft: 'auto',
          fontSize: '10px',
          color: accentColor,
          background: `${accentColor}22`,
          padding: '2px 7px',
          borderRadius: '20px',
          fontWeight: 600,
        }}>
          TEXT
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: '14px', position: 'relative' }}>
        {variables.length > 0 && (
          <div style={{ marginBottom: '10px' }}>
            <div style={{
              fontSize: '11px', fontWeight: 600, color: '#94a3b8',
              textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '5px'
            }}>
              Variables
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {variables.map(v => (
                <span key={v} style={{
                  background: `${accentColor}22`,
                  border: `1px solid ${accentColor}55`,
                  borderRadius: '6px',
                  padding: '2px 8px',
                  fontSize: '11px',
                  color: accentColor,
                  fontFamily: "'DM Mono', monospace",
                }}>
                  {`{{${v}}}`}
                </span>
              ))}
            </div>
          </div>
        )}

        <label style={{
          display: 'block', fontSize: '11px', fontWeight: 600,
          color: '#94a3b8', marginBottom: '5px',
          textTransform: 'uppercase', letterSpacing: '0.07em',
        }}>
          Text
        </label>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Enter text... use {{variable}} for dynamic inputs"
          style={{
            width: '100%',
            minHeight: '80px',
            background: '#0f0f1a',
            border: '1px solid #2d2d4e',
            borderRadius: '8px',
            padding: '8px 10px',
            color: '#e2e8f0',
            fontSize: '12px',
            outline: 'none',
            boxSizing: 'border-box',
            fontFamily: "'DM Mono', monospace",
            resize: 'none',
            lineHeight: 1.6,
            overflow: 'hidden',
            transition: 'border-color 0.2s',
          }}
          rows={Math.max(3, text.split('\n').length)}
          onFocus={e => e.target.style.borderColor = accentColor}
          onBlur={e => e.target.style.borderColor = '#2d2d4e'}
        />
        <div style={{ fontSize: '10px', color: '#475569', marginTop: '4px' }}>
          Tip: Use <code style={{ color: accentColor }}>{'{{varName}}'}</code> to create input handles
        </div>
      </div>

      {/* Variable input handles */}
      {variables.map((v, i) => (
        <Handle
          key={v}
          type="target"
          position={Position.Left}
          id={v}
          style={{
            top: variables.length === 1
              ? '50%'
              : `${25 + (i * 50 / (variables.length - 1 || 1))}%`,
            left: '-8px',
            width: '14px',
            height: '14px',
            background: accentColor,
            border: '2px solid #1e1e2e',
            borderRadius: '50%',
            boxShadow: `0 0 8px ${accentColor}88`,
            cursor: 'crosshair',
          }}
          title={v}
        />
      ))}

      {/* Output handle */}
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        style={{
          top: '50%',
          right: '-8px',
          width: '14px',
          height: '14px',
          background: accentColor,
          border: '2px solid #1e1e2e',
          borderRadius: '50%',
          boxShadow: `0 0 8px ${accentColor}88`,
        }}
      />
    </div>
  );
};
