export interface FeedbackResultDto<T> {
    message: string;
    data: Array<T>;
    meta: {
        app: string;
        pagination: boolean | null;
        page: number | null;
        show: number | null;
        search_personal_number: string;
        search_review_text: string | null;
        search_rating: string | null;
    };
    totalSelected: number;
    totalAll: number;
    totalPage: number;
}