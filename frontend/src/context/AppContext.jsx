import React, { createContext, useState, useEffect, useContext } from 'react';
import API from '../services/api';
import { AuthContext } from './AuthContext';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const { user, setUser } = useContext(AuthContext);
  const [cars, setCars] = useState([]);
  const [loadingCars, setLoadingCars] = useState(false);
  const [reservations, setReservations] = useState([]);
  const [activeReservation, setActiveReservation] = useState(null);
  
  // Custom Toast State
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // Filtering State
  const [filters, setFilters] = useState({
    pickupLocation: '',
    returnLocation: '',
    startDate: '',
    endDate: '',
    category: '',
    brand: '',
    fuel: '',
    transmission: '',
    minPrice: '',
    maxPrice: '',
    search: '',
  });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 4000);
  };

  // Fetch cars catalog with current query filters
  const fetchCars = async (customFilters = {}) => {
    setLoadingCars(true);
    try {
      const activeFilters = { ...filters, ...customFilters };
      const queryParams = new URLSearchParams();
      
      // Construct query string
      Object.entries(activeFilters).forEach(([key, value]) => {
        if (value && !['pickupLocation', 'returnLocation', 'startDate', 'endDate'].includes(key)) {
          queryParams.append(key, value);
        }
      });

      const response = await API.get(`/cars?${queryParams.toString()}`);
      if (response.data.success) {
        setCars(response.data.cars);
      }
    } catch (error) {
      console.error('Failed to load cars:', error.message);
      showToast('Error loading car listings.', 'error');
    } finally {
      setLoadingCars(false);
    }
  };

  // Fetch single car by ID
  const fetchCarById = async (id) => {
    try {
      const response = await API.get(`/cars/${id}`);
      if (response.data.success) {
        return response.data.car;
      }
    } catch (error) {
      console.error(`Failed to load car details for ${id}:`, error.message);
      showToast('Error loading car specifications.', 'error');
      return null;
    }
  };

  // Toggle favorite car
  const toggleFavorite = async (id) => {
    if (!user) {
      showToast('Please log in to add to favorites.', 'warning');
      return false;
    }
    try {
      const response = await API.post(`/cars/${id}/favorite`);
      if (response.data.success) {
        // Update local auth user favorites state
        setUser(prev => ({
          ...prev,
          favorites: response.data.favorites,
        }));
        showToast(response.data.isFavorite ? 'Added to favorites!' : 'Removed from favorites.', 'success');
        return true;
      }
    } catch (error) {
      console.error('Favorite toggle failed:', error.message);
      showToast('Could not update favorites.', 'error');
    }
    return false;
  };

  // Fetch my bookings
  const fetchMyReservations = async () => {
    try {
      const response = await API.get('/reservations/my');
      if (response.data.success) {
        setReservations(response.data.reservations);
      }
    } catch (error) {
      console.error('Error fetching reservations:', error.message);
    }
  };

  // Submit booking
  const createReservation = async (bookingData) => {
    try {
      const response = await API.post('/reservations', bookingData);
      if (response.data.success) {
        showToast('Reservation confirmed! Happy driving.', 'success');
        fetchMyReservations();
        return { success: true, reservation: response.data.reservation };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to submit booking. Check dates.';
      showToast(message, 'error');
      return { success: false, message };
    }
  };

  // Submit a review
  const addReview = async (carId, rating, comment) => {
    try {
      const response = await API.post(`/reviews/${carId}`, { rating, comment });
      if (response.data.success) {
        showToast('Review submitted! Thank you.', 'success');
        return { success: true, review: response.data.review };
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to submit review.';
      showToast(message, 'error');
      return { success: false, message };
    }
  };

  // Fetch reviews for a specific car
  const fetchReviewsForCar = async (carId) => {
    try {
      const response = await API.get(`/reviews/${carId}`);
      if (response.data.success) {
        return response.data.reviews;
      }
    } catch (error) {
      console.error('Failed to load reviews:', error.message);
      return [];
    }
  };

  // ADMIN OPERATIONS
  const fetchAdminStats = async () => {
    try {
      const response = await API.get('/admin/stats');
      if (response.data.success) {
        return response.data.stats;
      }
    } catch (error) {
      console.error('Error loading admin statistics:', error.message);
      showToast('Failed to fetch analytics statistics.', 'error');
    }
    return null;
  };

  const fetchAdminReservations = async () => {
    try {
      const response = await API.get('/reservations/all');
      if (response.data.success) {
        return response.data.reservations;
      }
    } catch (error) {
      console.error('Error fetching admin reservations:', error.message);
    }
    return [];
  };

  const updateReservationStatus = async (id, status) => {
    try {
      const response = await API.put(`/reservations/${id}/status`, { status });
      if (response.data.success) {
        showToast(`Reservation status updated to: ${status}`, 'success');
        return true;
      }
    } catch (error) {
      console.error('Error updating status:', error.message);
      showToast('Failed to update reservation status.', 'error');
    }
    return false;
  };

  const fetchAdminUsers = async () => {
    try {
      const response = await API.get('/admin/users');
      if (response.data.success) {
        return response.data.users;
      }
    } catch (error) {
      console.error('Error fetching admin users:', error.message);
    }
    return [];
  };

  const deleteAdminUser = async (id) => {
    try {
      const response = await API.delete(`/admin/users/${id}`);
      if (response.data.success) {
        showToast('User account successfully removed.', 'success');
        return true;
      }
    } catch (error) {
      console.error('Error deleting user:', error.message);
      showToast('Could not remove user account.', 'error');
    }
    return false;
  };

  const addNewCar = async (formData) => {
    try {
      const response = await API.post('/cars', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (response.data.success) {
        showToast('New luxury vehicle added successfully!', 'success');
        fetchCars();
        return true;
      }
    } catch (error) {
      console.error('Error creating car:', error.message);
      showToast('Failed to add new car.', 'error');
    }
    return false;
  };

  const editCar = async (id, formData) => {
    try {
      const response = await API.put(`/cars/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (response.data.success) {
        showToast('Vehicle specifications updated successfully!', 'success');
        fetchCars();
        return true;
      }
    } catch (error) {
      console.error('Error updating car:', error.message);
      showToast('Failed to edit car specifications.', 'error');
    }
    return false;
  };

  const deleteCar = async (id) => {
    try {
      const response = await API.delete(`/cars/${id}`);
      if (response.data.success) {
        showToast('Vehicle deleted successfully.', 'success');
        fetchCars();
        return true;
      }
    } catch (error) {
      console.error('Error removing car:', error.message);
      showToast('Could not delete vehicle.', 'error');
    }
    return false;
  };

  const clearFilters = () => {
    setFilters({
      pickupLocation: '',
      returnLocation: '',
      startDate: '',
      endDate: '',
      category: '',
      brand: '',
      fuel: '',
      transmission: '',
      minPrice: '',
      maxPrice: '',
      search: '',
    });
  };

  return (
    <AppContext.Provider
      value={{
        cars,
        loadingCars,
        reservations,
        activeReservation,
        setActiveReservation,
        toast,
        setToast,
        showToast,
        filters,
        setFilters,
        clearFilters,
        fetchCars,
        fetchCarById,
        toggleFavorite,
        fetchMyReservations,
        createReservation,
        addReview,
        fetchReviewsForCar,
        
        // ADMIN METRICS & HANDLERS
        fetchAdminStats,
        fetchAdminReservations,
        updateReservationStatus,
        fetchAdminUsers,
        deleteAdminUser,
        addNewCar,
        editCar,
        deleteCar
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
