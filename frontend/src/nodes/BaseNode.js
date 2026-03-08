import { Handle, Position } from 'reactflow';

export function BaseNode({ id, data, title, icon, accentColor = '#6366f1', inputs = [], outputs = [], children, style = {} }) {
  return (
    <div
      className="base-node"
      style={{
        background: 'linear-gradient(145deg, #1e1e2e, #16162a)',
        border: `1.5px solid ${accentColor}55`,
        borderRadius: '14px',
        padding: '0',
        minWidth: '220px',
        boxShadow: `0 0 0 1px ${accentColor}22, 0 8px 32px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.3)`,
        fontFamily: "'DM Sans', sans-serif",
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* Header */}
      <div
        style={{
          background: `linear-gradient(90deg, ${accentColor}33, ${accentColor}11)`,
          borderBottom: `1px solid ${accentColor}44`,
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        {icon && (
          <span style={{ fontSize: '16px', lineHeight: 1 }}>{icon}</span>
        )}
        <span
          style={{
            color: '#e2e8f0',
            fontWeight: 600,
            fontSize: '13px',
            letterSpacing: '0.02em',
          }}
        >
          {title}
        </span>
        <span
          style={{
            marginLeft: 'auto',
            fontSize: '10px',
            color: accentColor,
            background: `${accentColor}22`,
            padding: '2px 7px',
            borderRadius: '20px',
            fontWeight: 600,
            letterSpacing: '0.05em',
          }}
        >
          {id?.split('-')[0]?.toUpperCase() || 'NODE'}
        </span>
      </div>

      {/* Body */}
      <div style={{ padding: '14px', position: 'relative' }}>
        {children}
      </div>

      {/* Input Handles */}
      {inputs.map((input, i) => (
        <Handle
          key={`input-${input.id || i}`}
          type="target"
          position={Position.Left}
          id={input.id || `input-${i}`}
          style={{
            top: `${inputs.length === 1 ? 50 : 30 + (i * 40 / (inputs.length - 1 || 1))}%`,
            left: '-8px',
            width: '14px',
            height: '14px',
            background: input.color || accentColor,
            border: '2px solid #1e1e2e',
            borderRadius: '50%',
            boxShadow: `0 0 8px ${input.color || accentColor}88`,
            cursor: 'crosshair',
          }}
          title={input.label}
        />
      ))}

      {/* Output Handles */}
      {outputs.map((output, i) => (
        <Handle
          key={`output-${output.id || i}`}
          type="source"
          position={Position.Right}
          id={output.id || `output-${i}`}
          style={{
            top: `${outputs.length === 1 ? 50 : 30 + (i * 40 / (outputs.length - 1 || 1))}%`,
            right: '-8px',
            width: '14px',
            height: '14px',
            background: output.color || accentColor,
            border: '2px solid #1e1e2e',
            borderRadius: '50%',
            boxShadow: `0 0 8px ${output.color || accentColor}88`,
            cursor: 'crosshair',
          }}
          title={output.label}
        />
      ))}
    </div>
  );
}

// Helper: labeled field
export function NodeField({ label, children }) {
  return (
    <div style={{ marginBottom: '10px' }}>
      {label && (
        <label style={{
          display: 'block',
          fontSize: '11px',
          fontWeight: 600,
          color: '#94a3b8',
          marginBottom: '5px',
          textTransform: 'uppercase',
          letterSpacing: '0.07em',
        }}>
          {label}
        </label>
      )}
      {children}
    </div>
  );
}

// Helper: styled input
export function NodeInput({ value, onChange, placeholder, type = 'text', style = {} }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{
        width: '100%',
        background: '#0f0f1a',
        border: '1px solid #2d2d4e',
        borderRadius: '8px',
        padding: '7px 10px',
        color: '#e2e8f0',
        fontSize: '12px',
        outline: 'none',
        boxSizing: 'border-box',
        fontFamily: "'DM Mono', monospace",
        transition: 'border-color 0.2s',
        ...style,
      }}
      onFocus={e => e.target.style.borderColor = '#6366f1'}
      onBlur={e => e.target.style.borderColor = '#2d2d4e'}
    />
  );
}

// Helper: styled select
export function NodeSelect({ value, onChange, options = [], style = {} }) {
  return (
    <select
      value={value}
      onChange={onChange}
      style={{
        width: '100%',
        background: '#0f0f1a',
        border: '1px solid #2d2d4e',
        borderRadius: '8px',
        padding: '7px 10px',
        color: '#e2e8f0',
        fontSize: '12px',
        outline: 'none',
        boxSizing: 'border-box',
        fontFamily: "'DM Sans', sans-serif",
        cursor: 'pointer',
        ...style,
      }}
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  );
}
