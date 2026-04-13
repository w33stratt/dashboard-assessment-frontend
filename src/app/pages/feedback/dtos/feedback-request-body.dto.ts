export interface FeedbackRequestBodyDto {
    app: string,
    personal_number: string,
    review_text: string,
    scope: string[],
    rating: number
}