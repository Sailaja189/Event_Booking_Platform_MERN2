import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    }
  }),
  tagTypes: ['Events', 'Bookings', 'User'],
  endpoints: (builder) => ({
    getEvents: builder.query({
      query: (params) => ({
        url: '/events',
        params
      }),
      providesTags: ['Events']
    }),
    getEventById: builder.query({
      query: (id) => `/events/${id}`,
      providesTags: ['Events']
    }),
    createEvent: builder.mutation({
      query: (formData) => ({
        url: '/events',
        method: 'POST',
        body: formData
      }),
      invalidatesTags: ['Events']
    }),
    updateEvent: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/events/${id}`,
        method: 'PUT',
        body: formData
      }),
      invalidatesTags: ['Events']
    }),
    deleteEvent: builder.mutation({
      query: (id) => ({
        url: `/events/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['Events']
    }),
    getMyEvents: builder.query({
      query: () => '/events/my-events',
      providesTags: ['Events']
    }),
    getEventAnalytics: builder.query({
      query: (id) => `/events/${id}/analytics`
    }),
    bookTickets: builder.mutation({
      query: (data) => ({
        url: '/bookings',
        method: 'POST',
        body: data,
        headers: {
          'idempotency-key': `${Date.now()}-${Math.random()}`
        }
      }),
      invalidatesTags: ['Bookings', 'Events']
    }),
    getMyBookings: builder.query({
      query: () => '/bookings/my-bookings',
      providesTags: ['Bookings']
    }),
    cancelBooking: builder.mutation({
      query: (id) => ({
        url: `/bookings/${id}/cancel`,
        method: 'POST'
      }),
      invalidatesTags: ['Bookings', 'Events']
    }),
    simulatePayment: builder.mutation({
      query: (bookingId) => ({
        url: '/webhooks/simulate-payment',
        method: 'POST',
        body: { bookingId }
      }),
      invalidatesTags: ['Bookings']
    })
  })
});

export const {
  useGetEventsQuery,
  useGetEventByIdQuery,
  useCreateEventMutation,
  useUpdateEventMutation,
  useDeleteEventMutation,
  useGetMyEventsQuery,
  useGetEventAnalyticsQuery,
  useBookTicketsMutation,
  useGetMyBookingsQuery,
  useCancelBookingMutation,
  useSimulatePaymentMutation
} = apiSlice;
