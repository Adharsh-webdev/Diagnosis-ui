
import React, { useState } from 'react';
import { ArrowLeft, Activity, Thermometer, Hash, Trash2, Edit2, Plus, Eye } from 'lucide-react';
import { mockVisitHistory } from '../../data/appointments';
import styles from './patient.module.css';

export default function PatientDetail({ appointment, onBack }) {
  const [diagnoses, setDiagnoses] = useState([
    { id: 1, test: 'Anxiety Disorder', desc: 'Patient shows signs of elevated stress levels.' }
  ]);
  const [newDiagnosis, setNewDiagnosis] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const addDiagnosis = () => {
    if(!newDiagnosis) return;
    setDiagnoses([...diagnoses, { id: Date.now(), test: newDiagnosis, desc: newDesc }]);
    setNewDiagnosis('');
    setNewDesc('');
  };

  return (
    <div className={styles.container}>
      <div className={styles.headerRow}>
        <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
          <button onClick={onBack} className={styles.backBtn}>
            <ArrowLeft size={16} /> Back
          </button>
          <div>
            <h2 style={{fontSize: '1.25rem', fontWeight: 700}}>Registered OP</h2>
            <p style={{fontSize: '0.75rem', color: '#64748b'}}>Consult OP Patient</p>
          </div>
        </div>
        <div className={styles.typeToggle}>
          <button className={`${styles.toggleBtn} ${styles.toggleBtnActive}`}>OP</button>
          <button className={styles.toggleBtn}>IP</button>
        </div>
      </div>

      <div className={styles.detailGrid}>
        <div className={styles.detailLeft}>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem'}}>
            <div className={styles.card}>
              <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem'}}>
                <Hash size={16} color="#3b82f6" />
                <span style={{fontWeight: 700}}>OP-2024-0156</span>
              </div>
              <div className={styles.infoGrid}>
                <div><label className={styles.formLabel}>Name</label><strong>{appointment.patientName}</strong></div>
                <div><label className={styles.formLabel}>Patient ID</label><strong>PAT-001</strong></div>
                <div><label className={styles.formLabel}>Age</label><strong>34 Years</strong></div>
                <div><label className={styles.formLabel}>Blood</label><strong style={{color: '#ef4444'}}>O+</strong></div>
              </div>
            </div>

            <div className={styles.card}>
              <h4 className={styles.formLabel} style={{marginBottom: '1rem'}}>Vitals</h4>
              <div className={styles.vitalsGrid}>
                <div className={styles.vitalItem}>
                  <div className={styles.vitalIcon} style={{background: '#fff7ed', color: '#f97316'}}><Thermometer size={16} /></div>
                  <div><p className={styles.formLabel}>Temp</p><strong>101.2°F</strong></div>
                </div>
                <div className={styles.vitalItem}>
                  <div className={styles.vitalIcon} style={{background: '#fef2f2', color: '#ef4444'}}><Activity size={16} /></div>
                  <div><p className={styles.formLabel}>Pulse</p><strong>88 bpm</strong></div>
                </div>
              </div>
            </div>
          </div>

          <div className={`${styles.card} ${styles.cardBorderless}`}>
            <div className={styles.tabs}>
              <button className={`${styles.tabBtn} ${styles.tabBtnActive}`}>🩺 Diagnosis</button>
              <button className={styles.tabBtn}>Lab Testing</button>
              <button className={styles.tabBtn}>Prescription</button>
              <button className={styles.tabBtn}>Reports</button>
            </div>
            <div className={styles.formContent}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Diagnosis Type</label>
                <select className={styles.formSelect} value={newDiagnosis} onChange={e => setNewDiagnosis(e.target.value)}>
                  <option value="">Select Diagnosis</option>
                  <option value="Anxiety Disorder">Anxiety Disorder</option>
                  <option value="Common Flu">Common Flu</option>
                  <option value="Hypertension">Hypertension</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Notes</label>
                <textarea className={styles.formTextarea} placeholder="Enter clinical notes..." value={newDesc} onChange={e => setNewDesc(e.target.value)} />
              </div>
              <button className={styles.btnPrimary} onClick={addDiagnosis}>
                <Plus size={18} /> Add Diagnosis
              </button>

              <div style={{marginTop: '2rem'}}>
                <h4 className={styles.formLabel}>Active Diagnoses</h4>
                <div style={{overflowX: 'auto'}}>
                  <table style={{width: '100%', borderCollapse: 'collapse', marginTop: '0.5rem'}}>
                    <thead>
                      <tr style={{background: '#f8fafc', borderBottom: '1px solid #e2e8f0'}}>
                        <th style={{padding: '12px', textAlign: 'left', fontSize: '10px', color: '#64748b'}}>#</th>
                        <th style={{padding: '12px', textAlign: 'left', fontSize: '10px', color: '#64748b'}}>NAME</th>
                        <th style={{padding: '12px', textAlign: 'left', fontSize: '10px', color: '#64748b'}}>DESCRIPTION</th>
                        <th style={{padding: '12px', textAlign: 'right', fontSize: '10px', color: '#64748b'}}>ACTION</th>
                      </tr>
                    </thead>
                    <tbody>
                      {diagnoses.map((d, i) => (
                        <tr key={d.id} style={{borderBottom: '1px solid #f1f5f9'}}>
                          <td style={{padding: '12px', fontSize: '0.875rem'}}>{i+1}</td>
                          <td style={{padding: '12px', fontSize: '0.875rem'}}><strong>{d.test}</strong></td>
                          <td style={{padding: '12px', fontSize: '0.75rem', color: '#64748b'}}>{d.desc}</td>
                          <td style={{padding: '12px', textAlign: 'right'}}>
                            <div style={{display: 'flex', gap: '8px', justifyContent: 'flex-end'}}>
                              <button style={{background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer'}}><Edit2 size={14}/></button>
                              <button style={{background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer'}} onClick={() => setDiagnoses(diagnoses.filter(x => x.id !== d.id))}><Trash2 size={14}/></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.detailRight}>
          <div className={styles.card}>
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem'}}>
              <h4 style={{fontSize: '0.875rem', fontWeight: 700}}>Previous Visits</h4>
              <button style={{background: 'none', border: 'none', color: '#3b82f6', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer'}}>View all</button>
            </div>
            <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
              {mockVisitHistory.map((visit, i) => (
                <div key={i} className={styles.visitItem}>
                  <div style={{display: 'flex', alignItems: 'center'}}>
                    <div className={styles.visitDate}>
                      <p style={{fontSize: '1.25rem', fontWeight: 700, lineHeight: 1}}>{visit.date}</p>
                      <p style={{fontSize: '0.65rem', textTransform: 'uppercase', color: '#94a3b8'}}>{visit.month}</p>
                    </div>
                    <div className={styles.visitDivider}></div>
                    <div>
                      <span style={{fontSize: '0.65rem', fontWeight: 700, padding: '2px 6px', background: '#eff6ff', color: '#2563eb', borderRadius: '4px'}}>{visit.type}</span>
                      <p style={{fontSize: '0.65rem', color: '#94a3b8', marginTop: '4px'}}>{visit.tests} Tests Conducted</p>
                    </div>
                  </div>
                  <button style={{padding: '6px', borderRadius: '8px', border: '1px solid #e2e8f0', background: 'white', cursor: 'pointer'}}><Eye size={14} /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footerActions}>
        <button style={{border: 'none', background: 'none', fontWeight: 700, color: '#64748b', cursor: 'pointer'}}>Cancel</button>
        <button className={styles.btnPrimary} style={{width: 'auto', padding: '0.75rem 2.5rem', boxShadow: '0 4px 14px rgba(255,107,107,0.4)'}}>💾 Save Consult</button>
      </div>
    </div>
  );
}
