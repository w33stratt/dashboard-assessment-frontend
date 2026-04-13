export interface FeedbackDto {
    app: string;
    created_at: Date;
    id: string;
    personal_number: string;
    rating: number;
    review_text: string;
    scope: string[];
    updated_at: Date;
    personal_unit?: string;
    personal_name?: string;
}