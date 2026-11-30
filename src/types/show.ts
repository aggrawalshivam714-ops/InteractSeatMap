export type EventCategory = 'Drama' | 'Musical' | 'Comedy' | 'Concert' | 'Ballet'

export interface Showtime {
  id: string
  date: string
  time: string
  formattedDateTime: string
  hall: string
  availableSeats: number
  type?: 'Evening' | 'Matinee' | 'Gala'
}

export interface Show {
  id: string
  title: string
  tagline: string
  category: EventCategory
  genre: string
  duration: string
  intermission: string
  ageRating: string
  rating: number
  reviewsCount: number
  director: string
  theatreName: string
  venue: string
  venueAddress?: string
  pricingFrom: number
  featured?: boolean
  badge?: string
  posterImage: string
  bannerImage: string
  synopsis: string
  cast?: string[]
  creatives?: { role: string; name: string }[]
  criticQuotes?: { quote: string; publication: string; author: string }[]
  amenities?: string[]
  showtimes: Showtime[]
}
