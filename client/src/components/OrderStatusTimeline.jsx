import React from 'react';
import { Clock, CheckCircle2, PackageCheck, Truck, MapPin, Home, XCircle } from 'lucide-react';

export const OrderStatusTimeline = ({ status }) => {
  const steps = [
    { label: 'Pending', icon: Clock },
    { label: 'Confirmed', icon: CheckCircle2 },
    { label: 'Processing', icon: PackageCheck },
    { label: 'Shipped', icon: Truck },
    { label: 'Out for Delivery', icon: MapPin },
    { label: 'Delivered', icon: Home },
  ];

  if (status === 'Cancelled') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(244, 63, 94, 0.15)', color: '#fca5a5', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(244, 63, 94, 0.3)', width: 'fit-content' }}>
        <XCircle size={20} />
        <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Order Cancelled</span>
      </div>
    );
  }

  const currentStepIndex = steps.findIndex(
    (s) => s.label.toLowerCase() === (status || 'pending').toLowerCase()
  );

  const activeIndex = currentStepIndex === -1 ? 0 : currentStepIndex;

  return (
    <div style={{ padding: '1rem 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
        {/* Background Connecting Line */}
        <div
          style={{
            position: 'absolute',
            top: '20px',
            left: '30px',
            right: '30px',
            height: '3px',
            background: 'rgba(255, 255, 255, 0.1)',
            zIndex: 1,
          }}
        >
          <div
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #6366f1, #06b6d4, #10b981)',
              width: `${(activeIndex / (steps.length - 1)) * 100}%`,
              transition: 'width 0.4s ease',
            }}
          />
        </div>

        {/* Step Nodes */}
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isCompleted = idx <= activeIndex;
          const isCurrent = idx === activeIndex;

          return (
            <div
              key={step.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.4rem',
                zIndex: 2,
                position: 'relative',
              }}
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: isCompleted
                    ? 'linear-gradient(135deg, #6366f1, #06b6d4)'
                    : '#1e293b',
                  border: isCurrent
                    ? '2px solid #ffffff'
                    : isCompleted
                    ? 'none'
                    : '1px solid rgba(255,255,255,0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isCompleted ? '#ffffff' : 'var(--text-muted)',
                  boxShadow: isCurrent ? '0 0 15px rgba(99, 102, 241, 0.8)' : 'none',
                  transition: 'all 0.3s ease',
                }}
              >
                <Icon size={18} />
              </div>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: isCurrent ? 800 : isCompleted ? 700 : 500,
                  color: isCurrent ? '#38bdf8' : isCompleted ? '#ffffff' : 'var(--text-muted)',
                  textAlign: 'center',
                }}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
