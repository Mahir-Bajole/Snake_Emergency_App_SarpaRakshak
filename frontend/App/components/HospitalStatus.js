import React, { useEffect, useState, useRef } from 'react';
import { View, Text, ActivityIndicator, TouchableOpacity, Alert, StyleSheet, SafeAreaView, Linking } from 'react-native';
import { BASE_URL } from '../config';
import { Ionicons } from '@expo/vector-icons';

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  subtitle: { fontSize: 16, color: '#555', marginBottom: 16, textAlign: 'center' },
  badge: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginBottom: 12 },
  pending: { backgroundColor: '#FBBF24' },
  approved: { backgroundColor: '#34C759' },
  rejected: { backgroundColor: '#FF3B30' },
  badgeText: { color: '#fff', fontWeight: '700' },
  reason: { marginTop: 10, color: '#333' },
  button: { marginTop: 20, paddingHorizontal: 18, paddingVertical: 12, borderRadius: 12, backgroundColor: '#667eea' },
  buttonText: { color: '#fff', fontWeight: '600' }
});

const HospitalStatus = ({ route, navigation }) => {
  const { hospitalId, hospital } = route.params || {};
  const [status, setStatus] = useState(hospital ? hospital.status : 'PENDING');
  const [reason, setReason] = useState(hospital ? hospital.rejectionReason : null);
  const [approvedAt, setApprovedAt] = useState(hospital ? hospital.approvedDate : null);
  const [rejectedAt, setRejectedAt] = useState(hospital ? hospital.rejectedDate || hospital.updatedAt : null);
  const [loading, setLoading] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!hospitalId) return;
    const fetchStatus = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/public/hospitals/${hospitalId}`);
        if (!res.ok) {
          console.warn('HospitalStatus: non-OK response while polling status', res.status);
          return;
        }

        const data = await res.json();
        if (data.status && data.status !== status) setStatus(data.status);
        if (data.rejectionReason) setReason(data.rejectionReason);
        if (data.approvedDate) setApprovedAt(data.approvedDate);
        if (data.rejectedDate) setRejectedAt(data.rejectedDate);
        if (!data.rejectedDate && data.updatedAt) setRejectedAt(data.updatedAt);
      } catch (err) {
        console.warn('HospitalStatus: status poll failed (network or parse error)', err);
      }
    };

    fetchStatus();
    intervalRef.current = setInterval(fetchStatus, 6000);
    return () => clearInterval(intervalRef.current);
  }, [hospitalId]);

  const handleResubmit = () => {
    navigation.navigate('HospitalRegistration', { prefill: hospital, resubmission: true });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Ionicons name={status === 'APPROVED' ? 'checkmark-circle' : status === 'REJECTED' ? 'close-circle' : 'time'} size={72} color={status === 'APPROVED' ? '#34C759' : status === 'REJECTED' ? '#FF3B30' : '#FBBF24'} />
      <Text style={styles.title}>{status === 'APPROVED' ? 'Registration Approved' : status === 'REJECTED' ? 'Registration Rejected' : 'Application Pending'}</Text>
      <Text style={styles.subtitle}>{status === 'APPROVED' ? 'Your hospital is now visible to users.' : status === 'REJECTED' ? 'Your application was rejected for the following reason:' : 'Your application is under review. You will be notified once approved.'}</Text>

      <View style={[styles.badge, status === 'APPROVED' ? styles.approved : status === 'REJECTED' ? styles.rejected : styles.pending]}>
        <Text style={styles.badgeText}>{status}</Text>
      </View>

      {status === 'REJECTED' && reason && (
        <Text style={styles.reason}>{reason}</Text>
      )}

      {status === 'REJECTED' && (
        <TouchableOpacity style={styles.button} onPress={handleResubmit}>
          <Text style={styles.buttonText}>Resubmit Application</Text>
        </TouchableOpacity>
      )}

      {/* Contact support */}
      <TouchableOpacity
        style={[styles.button, { marginTop: 12, backgroundColor: '#475569' }]}
        onPress={() => {
          const subject = encodeURIComponent(`Support request: Hospital registration ${hospitalId || ''}`);
          const body = encodeURIComponent('Please help with my hospital registration.\n\nHospital ID: ' + (hospitalId || 'N/A') + '\n\n');
          Linking.openURL(`mailto:support@example.com?subject=${subject}&body=${body}`);
        }}
      >
        <Text style={styles.buttonText}>Contact Support</Text>
      </TouchableOpacity>

      {/* Timestamps */}
      {approvedAt && status === 'APPROVED' && (
        <Text style={{ marginTop: 12, color: '#333' }}>Approved at: {new Date(approvedAt).toLocaleString()}</Text>
      )}
      {rejectedAt && status === 'REJECTED' && (
        <Text style={{ marginTop: 12, color: '#333' }}>Rejected at: {new Date(rejectedAt).toLocaleString()}</Text>
      )}

      {status === 'PENDING' && (
        <Text style={{ marginTop: 18, color: '#666' }}>We'll recheck and update the status automatically.</Text>
      )}

      {status === 'APPROVED' && (
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.buttonText}>Back to Home</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

export default HospitalStatus;
