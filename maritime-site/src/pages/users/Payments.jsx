import React, { useState, useEffect } from 'react';
import PaymentPage from './PaymentPage'; 

const Payments = ({ isSidebarExpanded = false }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  const [activeTab, setActiveTab] = useState('balances'); 
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [checkoutCourse, setCheckoutCourse] = useState(null);

  const COLORS = {
    primary: '#d90429', 
    primaryGrad: 'linear-gradient(135deg, #d90429 0%, #8d021f 100%)',
    navy: '#001d3d',
    white: '#ffffff',
    lightBg: '#f4f7fa',
    success: '#16a34a',
    warning: '#f59e0b',
    overlay: 'rgba(0, 29, 61, 0.85)'
  };

  const SIDEBAR_WIDTH = isSidebarExpanded ? '280px' : '95px';
  const currentMargin = isMobile ? '0px' : SIDEBAR_WIDTH;

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const pendingPayments = [
    { 
      id: 'INV-2026-004', 
      title: 'Advanced Firefighting',
      category: 'STCW Mandatory',
      courseFee: 4500,
      certFee: 500,
      regFee: 250,
      dueDate: 'April 20, 2026'
    },
    { 
      id: 'INV-2026-009', 
      title: 'Basic Training (BT) Refresher',
      category: 'STCW Mandatory',
      courseFee: 3000,
      certFee: 500,
      regFee: 250,
      dueDate: 'May 05, 2026'
    }
  ];

  const paymentHistory = [
    { 
      id: 'PAY-9901', 
      date: 'March 10, 2026', 
      amount: 5250, 
      method: 'GCash', 
      status: 'Confirmed',
      course: 'Security Awareness Training (SAT)',
      fee: 4500,
      certFee: 500,
      regFee: 250,
      refNo: 'GC-992831002'
    }
  ];

  const formatPHP = (amount) => `₱${amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

  const handlePaymentSuccess = () => {
    alert("Payment Successful! Your transaction is being processed.");
    setCheckoutCourse(null);
  };

  const initiatePay = (item) => {
    const total = item.courseFee + item.certFee + item.regFee;
    setCheckoutCourse({
      ...item,
      price: formatPHP(total)
    });
  };

  if (checkoutCourse) {
    return (
      <PaymentPage 
        course={checkoutCourse} 
        onCancel={() => setCheckoutCourse(null)} 
        onSuccess={handlePaymentSuccess} 
      />
    );
  }

  return (
    <div style={{
      marginLeft: currentMargin,
      background: COLORS.lightBg,
      minHeight: '100vh',
      transition: 'all 0.4s ease',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'Montserrat', sans-serif"
    }}>
      
      {/* HEADER */}
      <div style={headerBanner(COLORS, isMobile)}>
        <h1 style={{ fontSize: isMobile ? '1.5rem' : '2.5rem', fontWeight: 900, margin: 0, letterSpacing: '-1px', textTransform: 'uppercase' }}>
          Payments & Billing
        </h1>
        <p style={{ fontSize: '0.9rem', opacity: 0.9, margin: '8px 0 0', fontWeight: 500 }}>
          Manage your balances and view transaction history.
        </p>
      </div>

      <div style={{ padding: isMobile ? '20px 15px' : '30px 60px', flex: 1 }}>
        
        {/* TAB CONTROLS */}
        <div style={tabContainerStyle}>
          <button 
            onClick={() => setActiveTab('balances')}
            style={activeTab === 'balances' ? activeTabStyle(COLORS) : inactiveTabStyle}
          >
            Balances <span style={countBadge(COLORS)}>{pendingPayments.length}</span>
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            style={activeTab === 'history' ? activeTabStyle(COLORS) : inactiveTabStyle}
          >
            History <span style={countBadge(COLORS)}>{paymentHistory.length}</span>
          </button>
        </div>

        {/* TAB CONTENT */}
        <div style={isMobile ? {} : cardStyle}>
          {activeTab === 'balances' ? (
            <div style={isMobile ? mobileGridStyle : { overflowX: 'auto' }}>
              {isMobile ? (
                // MOBILE CARD VIEW FOR BALANCES
                pendingPayments.map((item) => {
                  const total = item.courseFee + item.certFee + item.regFee;
                  return (
                    <div key={item.id} style={mobileCardStyle}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '15px' }}>
                        <div>
                          <div style={{ fontSize: '0.7rem', color: COLORS.primary, fontWeight: '800', textTransform: 'uppercase' }}>{item.category}</div>
                          <div style={{ fontWeight: '900', color: COLORS.navy, fontSize: '1rem', marginTop: '4px' }}>{item.title}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Invoice ID</div>
                          <div style={{ fontSize: '0.75rem', fontWeight: '700' }}>{item.id}</div>
                        </div>
                      </div>
                      
                      <div style={mobileDetailRow}>
                        <span style={mobileLabel}>Due Date:</span>
                        <span style={{ fontWeight: '700', fontSize: '0.85rem' }}>{item.dueDate}</span>
                      </div>
                      
                      <div style={{ ...mobileDetailRow, borderTop: '1px solid #f1f5f9', paddingTop: '10px', marginTop: '10px' }}>
                        <span style={mobileLabel}>Total Amount:</span>
                        <span style={{ fontWeight: '900', color: COLORS.primary, fontSize: '1.1rem' }}>{formatPHP(total)}</span>
                      </div>

                      <button onClick={() => initiatePay(item)} style={mobilePayBtnStyle}>
                        Pay Now
                      </button>
                    </div>
                  );
                })
              ) : (
                // DESKTOP TABLE VIEW
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '2px solid #f1f5f9' }}>
                      <th style={thStyle}>Course / Program</th>
                      <th style={thStyle}>Breakdown</th>
                      <th style={thStyle}>Total Due</th>
                      <th style={{ ...thStyle, textAlign: 'right' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingPayments.map((item) => {
                      const total = item.courseFee + item.certFee + item.regFee;
                      return (
                        <tr key={item.id} className="table-row">
                          <td style={tdStyle}>
                            <div style={{ fontWeight: '800', color: COLORS.navy }}>{item.title}</div>
                            <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Due: {item.dueDate}</div>
                          </td>
                          <td style={tdStyle}>
                             <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                               Fee: {formatPHP(item.courseFee)}<br/>
                               Cert: {formatPHP(item.certFee)}
                             </div>
                          </td>
                          <td style={{ ...tdStyle, fontWeight: '900', color: COLORS.primary }}>
                            {formatPHP(total)}
                          </td>
                          <td style={{ ...tdStyle, textAlign: 'right' }}>
                            <button onClick={() => initiatePay(item)} style={payNowBtnStyle}>
                              Pay Balance
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          ) : (
            <div style={isMobile ? mobileGridStyle : { overflowX: 'auto' }}>
              {isMobile ? (
                // MOBILE CARD VIEW FOR HISTORY
                paymentHistory.map((item) => (
                  <div key={item.id} style={mobileCardStyle}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                      <span style={methodBadge}>{item.method}</span>
                      <span style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '700' }}>{item.date}</span>
                    </div>
                    
                    <div style={{ fontWeight: '800', color: COLORS.navy, fontSize: '0.95rem', marginBottom: '5px' }}>{item.course}</div>
                    <div style={{ fontSize: '0.7rem', color: '#64748b', marginBottom: '15px' }}>Ref: {item.refNo}</div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '12px' }}>
                      <span style={{ fontWeight: '900', fontSize: '1rem' }}>{formatPHP(item.amount)}</span>
                      <button 
                        onClick={() => { setSelectedPayment(item); setIsModalOpen(true); }}
                        style={mobileViewBtnStyle}>
                        View Receipt
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                // DESKTOP TABLE VIEW
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '2px solid #f1f5f9' }}>
                      <th style={thStyle}>Date & Method</th>
                      <th style={thStyle}>Description</th>
                      <th style={thStyle}>Amount</th>
                      <th style={{ ...thStyle, textAlign: 'right' }}>Receipt</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paymentHistory.map((item) => (
                      <tr key={item.id} className="table-row">
                        <td style={tdStyle}>
                          <div style={{ fontWeight: '700' }}>{item.date}</div>
                          <span style={methodBadge}>{item.method}</span>
                        </td>
                        <td style={tdStyle}>
                           <div style={{ fontWeight: '700', fontSize: '0.8rem' }}>{item.course}</div>
                           <div style={{ fontSize: '0.65rem', color: '#94a3b8' }}>Ref: {item.refNo}</div>
                        </td>
                        <td style={{ ...tdStyle, fontWeight: '800' }}>{formatPHP(item.amount)}</td>
                        <td style={{ ...tdStyle, textAlign: 'right' }}>
                          <button 
                            onClick={() => { setSelectedPayment(item); setIsModalOpen(true); }}
                            style={viewBtnStyle}>
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>

      {/* RECEIPT MODAL */}
      {isModalOpen && selectedPayment && (
        <div style={modalOverlayStyle} onClick={() => setIsModalOpen(false)}>
          <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
            <div style={{ padding: '25px', textAlign: 'center', background: COLORS.navy, color: 'white' }}>
              <div style={{ fontWeight: '900', fontSize: '1.1rem', letterSpacing: '1px' }}>GRANDLINE MARITIME</div>
              <div style={{ fontSize: '0.65rem', opacity: 0.7, textTransform: 'uppercase' }}>Official Receipt</div>
            </div>
            
            <div style={{ padding: '25px' }}>
              <div style={receiptRowStyle}><span style={receiptLabelStyle}>Course Fee:</span><span style={receiptValueStyle}>{formatPHP(selectedPayment.fee)}</span></div>
              <div style={receiptRowStyle}><span style={receiptLabelStyle}>Certificate Fee:</span><span style={receiptValueStyle}>{formatPHP(selectedPayment.certFee)}</span></div>
              <div style={receiptRowStyle}><span style={receiptLabelStyle}>Registration Fee:</span><span style={receiptValueStyle}>{formatPHP(selectedPayment.regFee)}</span></div>
              
              <div style={{ ...receiptRowStyle, marginTop: '15px', borderTop: '2px dashed #f1f5f9', paddingTop: '15px' }}>
                <span style={{ ...receiptLabelStyle, color: COLORS.navy, fontSize: '0.85rem' }}>TOTAL PAID</span>
                <span style={{ ...receiptValueStyle, color: COLORS.primary, fontSize: '1.1rem' }}>{formatPHP(selectedPayment.amount)}</span>
              </div>

              <div style={{ marginTop: '20px', background: '#f8fafc', padding: '15px', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
                <div style={detailItemStyle}><strong>Ref No:</strong> {selectedPayment.refNo}</div>
                <div style={detailItemStyle}><strong>Method:</strong> {selectedPayment.method}</div>
                <div style={detailItemStyle}><strong>Date:</strong> {selectedPayment.date}</div>
              </div>
            </div>

            <button onClick={() => setIsModalOpen(false)} style={closeBtnStyle}>DISMISS</button>
          </div>
        </div>
      )}

      <style>
        {`
          .table-row { transition: 0.2s; border-bottom: 1px solid #f8fafc; }
          .table-row:hover { background: #fdfdfd; }
          button:active { transform: scale(0.97); }
        `}
      </style>
    </div>
  );
};

// --- STYLES ---

const mobileGridStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '15px'
};

const mobileCardStyle = {
  background: 'white',
  padding: '20px',
  borderRadius: '20px',
  boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
  border: '1px solid #f1f5f9'
};

const mobileDetailRow = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '8px'
};

const mobileLabel = {
  fontSize: '0.75rem',
  color: '#94a3b8',
  fontWeight: '600'
};

const mobilePayBtnStyle = {
  width: '100%',
  marginTop: '15px',
  padding: '12px',
  background: '#d90429',
  color: 'white',
  border: 'none',
  borderRadius: '12px',
  fontWeight: '800',
  fontSize: '0.85rem',
  textTransform: 'uppercase',
  cursor: 'pointer'
};

const mobileViewBtnStyle = {
  padding: '8px 15px',
  background: '#f1f5f9',
  color: '#001d3d',
  border: 'none',
  borderRadius: '8px',
  fontWeight: '800',
  fontSize: '0.7rem',
  cursor: 'pointer'
};

const tabContainerStyle = {
  display: 'flex',
  gap: '8px',
  marginBottom: '20px',
  background: '#e2e8f0',
  padding: '5px',
  borderRadius: '15px',
  width: 'fit-content'
};

const activeTabStyle = (COLORS) => ({
  background: 'white',
  color: COLORS.navy,
  border: 'none',
  padding: '10px 18px',
  borderRadius: '12px',
  fontWeight: '800',
  fontSize: '0.85rem',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  boxShadow: '0 4px 10px rgba(0,0,0,0.05)'
});

const inactiveTabStyle = {
  background: 'transparent',
  color: '#64748b',
  border: 'none',
  padding: '10px 18px',
  borderRadius: '12px',
  fontWeight: '700',
  fontSize: '0.85rem',
  cursor: 'pointer'
};

const countBadge = (COLORS) => ({
  background: COLORS.primary,
  color: 'white',
  padding: '2px 7px',
  borderRadius: '20px',
  fontSize: '0.6rem',
  fontWeight: '900'
});

const headerBanner = (COLORS, isMobile) => ({
  padding: isMobile ? '35px 20px' : '50px 60px',
  background: COLORS.primaryGrad,
  color: 'white',
  borderRadius: isMobile ? '0' : '0 0 40px 40px',
});

const cardStyle = { 
  background: 'white', padding: '20px', borderRadius: '25px', 
  boxShadow: '0 4px 20px rgba(0,0,0,0.02)', border: '1px solid #f1f5f9' 
};

const thStyle = { padding: '12px 10px', fontSize: '0.65rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '800' };
const tdStyle = { padding: '15px 10px', fontSize: '0.85rem', color: '#334155' };

const payNowBtnStyle = { 
  background: '#d90429', color: 'white', border: 'none', padding: '10px 18px', 
  borderRadius: '10px', fontWeight: '800', fontSize: '0.7rem', cursor: 'pointer', textTransform: 'uppercase' 
};

const viewBtnStyle = { 
  background: '#f1f5f9', color: '#001d3d', border: 'none', padding: '8px 14px', 
  borderRadius: '8px', fontWeight: '800', fontSize: '0.65rem', cursor: 'pointer' 
};

const methodBadge = {
  background: '#e0f2fe', color: '#0369a1', padding: '4px 10px', borderRadius: '6px', fontSize: '0.65rem', fontWeight: '800'
};

const modalOverlayStyle = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0, 29, 61, 0.9)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, padding: '20px' };
const modalContentStyle = { background: 'white', width: '100%', maxWidth: '400px', borderRadius: '25px', overflow: 'hidden' };
const receiptRowStyle = { display: 'flex', justifyContent: 'space-between', marginBottom: '8px' };
const receiptLabelStyle = { fontSize: '0.75rem', color: '#64748b', fontWeight: '600' };
const receiptValueStyle = { fontSize: '0.8rem', color: '#1e293b', fontWeight: '800' };
const detailItemStyle = { fontSize: '0.7rem', color: '#475569', marginBottom: '4px' };
const closeBtnStyle = { width: '100%', padding: '18px', border: 'none', background: '#001d3d', color: 'white', fontWeight: '900', fontSize: '0.8rem', cursor: 'pointer' };

export default Payments;