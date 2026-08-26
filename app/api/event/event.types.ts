export interface GetEventsQueryPayload {
  id?: string;
  title?: string;
  description?: string;
  status?: string;
  saleStartFrom?: string;
  saleStartTo?: string;
  saleEndFrom?: string;
  saleEndTo?: string;
  eventStartFrom?: string;
  eventStartTo?: string;
  createdFrom?: string;
  createdTo?: string;
  updatedFrom?: string;
  updatedTo?: string;
  locationId?: string;
  page?: number;
  limit?: number;
}

export interface EventImagePayload {
  url: string;
  imageType?: string;
  isPrimary?: boolean;
}

export interface EventArtistPayload {
  artistId: string;
  role: string;
}

export interface CreateEventPayload {
  title: string;
  description: string;
  status: string;
  saleStartTime: string;
  saleEndTime: string;
  eventStartTime: string;
  locationId: string;
  zonePrices: Record<string, number>;
  isFeatured?: boolean;
  images?: EventImagePayload[];
  artists?: EventArtistPayload[];
  categoryIds?: string[];
}

export interface UpdateEventPayload {
  title?: string;
  description?: string;
  status?: string;
  saleStartTime?: string;
  saleEndTime?: string;
  eventStartTime?: string;
  locationId?: string;
  zonePrices?: Record<string, number>;
  categoryIds?: string[];
  isFeatured?: boolean;
  images?: EventImagePayload[];
  artists?: EventArtistPayload[];
}

export interface EventDetail {
  id: string;
  title: string;
  slug: string;
  description: string;
  status: string;
  isFeatured: boolean;
  saleStartTime: string;
  saleEndTime: string;
  eventStartTime: string;
  layoutFilePath: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface EventDetailLocation {
  id: string;
  name: string;
  address: string;
  capacity: number;
  layoutFilePath: string;
  createdAt: string;
  updatedAt: string;
}

export interface EventDetailImage {
  id: string;
  url: string;
  imageType: string;
  isPrimary: boolean;
}

export interface EventDetailArtist {
  id: string;
  name: string;
  bio: string;
  avatarUrl: string;
  socialLinks: Record<string, string>;
}

export interface EventDetailCategoryChild {
  id: string;
  name: string;
  slug: string;
  imageUrl: string | null;
}

export interface EventDetailCategory {
  id: string;
  name: string;
  slug: string;
  parent: string | null;
  imageUrl: string | null;
  child: EventDetailCategoryChild[];
}

export interface EventDetailZone {
  id: string;
  name: string;
  price: string;
  totalSeats: number;
  availableSeats: number;
  isSelling: boolean;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface EventDetailData {
  event: EventDetail;
  location: EventDetailLocation;
  images: EventDetailImage[];
  artists: EventDetailArtist[];
  categories: EventDetailCategory[];
  zones: EventDetailZone[];
}

export interface GetEventDetailResponse {
  success: boolean;
  message: string;
  data: EventDetailData;
}

export interface EventLayoutZone {
  name: string;
  color: string;
  type: string;
  svgPath: string;
}

export interface EventLayoutData {
  canvasWidth: number;
  canvasHeight: number;
  zones: EventLayoutZone[];
}