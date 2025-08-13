export interface Event {
	id: number;
	title: string;
	description: string;
	event_date: string;
	event_time: string;
	location: string;
	featured_image_url?: string;
}

export interface News {
	id: number;
	title: string;
	content: string;
	featured_image_url?: string;
	created_at: string;
	updated_at: string;
}
