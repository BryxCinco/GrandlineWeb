import React from 'react';

const Receipt = ({ course, userName, onFinish }) => {
  const transactionId = "GMT-" + Math.floor(Math.random() * 1000000);
  const currentDate = new Date().toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div style={{ 
      padding: '40px 20px', 
      background: '#f0f2f5', 
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      {/* Receipt Card */}
      <div id="receipt-content" style={{ 
        background: '#fff', 
        width: '100%', 
        maxWidth: '600px', 
        padding: '40px', 
        borderRadius: '8px', 
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        position: 'relative',
        borderTop: '8px solid #001f3f'
      }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ margin: '0', color: '#001f3f', letterSpacing: '2px' }}>GRANDLINE MARITIME</h2>
          <p style={{ margin: '5px 0', fontSize: '0.85rem', color: '#666' }}>
            Training & Management System Portal<br/>
            Official Digital Receipt
          </p>
        </div>

        <div style={{ borderBottom: '1px dashed #ddd', marginBottom: '25px' }}></div>

        {/* Transaction Info */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px', fontSize: '0.9rem' }}>
          <div>
            <p style={{ color: '#888', margin: '0 0 5px 0' }}>Transaction ID</p>
            <p style={{ fontWeight: 'bold', margin: 0 }}>{transactionId}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ color: '#888', margin: '0 0 5px 0' }}>Date Issued</p>
            <p style={{ fontWeight: 'bold', margin: 0 }}>{currentDate}</p>
          </div>
        </div>

        {/* Billing Details */}
        <div style={{ marginBottom: '30px' }}>
          <p style={{ color: '#888', margin: '0 0 5px 0', fontSize: '0.9rem' }}>Enrollee Name</p>
          <p style={{ fontWeight: 'bold', margin: 0, fontSize: '1.1rem', textTransform: 'uppercase' }}>
            {userName || "Valued Seafarer"}
          </p>
        </div>

        {/* Course Details Table */}
        <div style={{ background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ fontWeight: '600' }}>Course Description</span>
            <span style={{ fontWeight: '600' }}>Amount</span>
          </div>
          <div style={{ borderBottom: '1px solid #eee', marginBottom: '10px' }}></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
            <span style={{ maxWidth: '70%' }}>{course?.title || "Maritime Course"}</span>
            <span>{course?.price || "₱0.00"}</span>
          </div>
        </div>

        {/* Total */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 10px' }}>
          <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>TOTAL PAID</span>
          <span style={{ fontSize: '1.8rem', fontWeight: '900', color: '#2e7d32' }}>
            {course?.price || "₱0.00"}
          </span>
        </div>

        {/* Footer Note */}
        <div style={{ marginTop: '40px', textAlign: 'center', fontSize: '0.8rem', color: '#999' }}>
          <p>This is a system-generated receipt. No signature is required.</p>
          <p>Please present this digital receipt or a screenshot during the first day of your training.</p>
        </div>

        {/* Decorative Circles (Punch holes look) */}
        <div style={{ 
          position: 'absolute', bottom: '-15px', left: '20px', right: '20px', 
          display: 'flex', justifyContent: 'space-between' 
        }}>
          {[...Array(10)].map((_, i) => (
            <div key={i} style={{ width: '15px', height: '15px', background: '#f0f2f5', borderRadius: '50%' }}></div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ marginTop: '30px', display: 'flex', gap: '15px', width: '100%', maxWidth: '600px' }}>
        <button 
          onClick={() => window.print()}
          style={{ 
            flex: 1, padding: '15px', background: '#001f3f', color: '#fff', 
            border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' 
          }}
        >
          🖨️ PRINT RECEIPT
        </button>
        <button 
          onClick={onFinish}
          style={{ 
            flex: 1, padding: '15px', background: '#d32f2f', color: '#fff', 
            border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' 
          }}
        >
          GO TO MY COURSES
        </button>
      </div>
    </div>
  );
};

export default Receipt;