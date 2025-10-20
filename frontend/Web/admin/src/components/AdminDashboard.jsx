import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import { CheckCircle, XCircle, Clock, MapPin, Phone, User, Building, Search, Filter } from 'lucide-react';


const API_BASE_URL = 'http://localhost:9191/api';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('hospitals');
  const [hospitals, setHospitals] = useState([]);
  const [rescuers, setRescuers] = useState([]);
  const [filter, setFilter] = useState('PENDING');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');


  useEffect(() => {
  fetchData();
}, [activeTab, filter]);

const fetchData = async () => {
  setLoading(true);
  try {
    if (activeTab === 'hospitals') {
      const resp = await adminAPI.getHospitals(filter);
      setHospitals(resp.data || resp);
    } else {
      const resp = await adminAPI.getRescuers(filter);
      setRescuers(resp.data || resp);
    }
  } catch (error) {
    console.error('Error fetching data:', error?.response?.data || error.message || error);
  } finally {
    setLoading(false);
  }
};


 const handleApprove = async (id, type) => {
  const approvedBy = "admin"; 

  try {
    if (type === 'hospitals') {
      await adminAPI.approveHospital(id, approvedBy);
    } else {
      await adminAPI.approveRescuer(id, approvedBy);
    }

    alert(`${type === 'hospitals' ? 'Hospital' : 'Rescuer'} approved successfully!`);
    fetchData();
    setSelectedItem(null);
  } catch (error) {
    console.error('Error approving:', error);
  }
};


  const handleReject = async (id, type) => {
    if (!rejectionReason.trim()) {
      alert('Please provide a rejection reason');
      return;
    }
    
 
    try {
      if (type === 'hospitals') {
        await adminAPI.rejectHospital(id, rejectionReason);
      } else {
        await adminAPI.rejectRescuer(id, rejectionReason);
      }
      
      alert(`${type === 'hospitals' ? 'Hospital' : 'Rescuer'} rejected successfully!`);
      fetchData();
      setSelectedItem(null);
      setRejectionReason('');
    } catch (error) {
      console.error('Error rejecting:', error);
    }
  };

  const filteredData = () => {
    const data = activeTab === 'hospitals' ? hospitals : rescuers;
    return data
      .filter(item => item.status === filter)
      .filter(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
  };

  const StatusBadge = ({ status }) => {
    const styles = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      APPROVED: 'bg-green-100 text-green-800',
      REJECTED: 'bg-red-100 text-red-800'
    };
    
    const icons = {
      PENDING: <Clock className="w-4 h-4" />,
      APPROVED: <CheckCircle className="w-4 h-4" />,
      REJECTED: <XCircle className="w-4 h-4" />
    };
    
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 ${styles[status]}`}>
        {icons[status]}
        {status}
      </span>
    );
  };

  const DetailModal = ({ item, type, onClose }) => {
    if (!item) return null;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {type === 'hospitals' ? 'Hospital' : 'Rescuer'} Details
              </h2>
              <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                {type === 'hospitals' ? <Building className="w-5 h-5 text-blue-600" /> : <User className="w-5 h-5 text-blue-600" />}
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="font-semibold text-gray-800">{item.name}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-semibold text-gray-800">{item.address}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-500">Contact</p>
                  <p className="font-semibold text-gray-800">{item.contact}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Latitude</p>
                  <p className="font-semibold text-gray-800">{item.latitude}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Longitude</p>
                  <p className="font-semibold text-gray-800">{item.longitude}</p>
                </div>
              </div>
              
              {type === 'hospitals' && (
                <div>
                  <p className="text-sm text-gray-500">Antivenom Available</p>
                  <p className={`font-semibold ${item.hasAntivenom ? 'text-green-600' : 'text-red-600'}`}>
                    {item.hasAntivenom ? 'Yes' : 'No'}
                  </p>
                </div>
              )}
              
              {type === 'rescuers' && (
                <div>
                  <p className="text-sm text-gray-500">Available</p>
                  <p className={`font-semibold ${item.available ? 'text-green-600' : 'text-red-600'}`}>
                    {item.available ? 'Yes' : 'No'}
                  </p>
                </div>
              )}
              
              <div>
                <p className="text-sm text-gray-500">Registration Date</p>
                <p className="font-semibold text-gray-800">
                  {new Date(item.registrationDate).toLocaleString()}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <div className="mt-1">
                  <StatusBadge status={item.status} />
                </div>
              </div>
            </div>
            
            {item.status === 'PENDING' && (
              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rejection Reason (if rejecting)
                  </label>
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows="3"
                    placeholder="Enter reason for rejection..."
                  />
                </div>
                
                <div className="flex gap-3">
                  <button
                    onClick={() => handleApprove(item.id, activeTab)}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition"
                  >
                    <CheckCircle className="w-5 h-5" />
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(item.id, activeTab)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition"
                  >
                    <XCircle className="w-5 h-5" />
                    Reject
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 shadow-lg">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-blue-100 mt-1">Manage Hospital & Rescuer Registrations</p>
      </div>
      
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('hospitals')}
              className={`flex-1 py-4 px-6 font-semibold transition ${
                activeTab === 'hospitals'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Building className="w-5 h-5 inline mr-2" />
              Hospitals
            </button>
            <button
              onClick={() => setActiveTab('rescuers')}
              className={`flex-1 py-4 px-6 font-semibold transition ${
                activeTab === 'rescuers'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <User className="w-5 h-5 inline mr-2" />
              Rescuers
            </button>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('PENDING')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === 'PENDING'
                    ? 'bg-yellow-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Pending
              </button>
              <button
                onClick={() => setFilter('APPROVED')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === 'APPROVED'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Approved
              </button>
              <button
                onClick={() => setFilter('REJECTED')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === 'REJECTED'
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Rejected
              </button>
            </div>
          </div>
        </div>
        
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredData().map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition cursor-pointer p-6"
                onClick={() => setSelectedItem(item)}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                  <StatusBadge status={item.status} />
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                    <p className="text-gray-600">{item.address}</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <p className="text-gray-600">{item.contact}</p>
                  </div>
                  
                  {activeTab === 'hospitals' && item.hasAntivenom && (
                    <div className="mt-3 bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-medium inline-block">
                      Antivenom Available
                    </div>
                  )}
                  
                  {activeTab === 'rescuers' && item.available && (
                    <div className="mt-3 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-medium inline-block">
                      Available
                    </div>
                  )}
                </div>
                
                <div className="mt-4 pt-4 border-t text-xs text-gray-500">
                  Registered: {new Date(item.registrationDate).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
        
        {!loading && filteredData().length === 0 && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <Filter className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No {filter.toLowerCase()} registrations found</p>
          </div>
        )}
      </div>
      
      {selectedItem && (
        <DetailModal
          item={selectedItem}
          type={activeTab}
          onClose={() => {
            setSelectedItem(null);
            setRejectionReason('');
          }}
        />
      )}
    </div>
  );
};

export default AdminDashboard;