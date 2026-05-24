/* Options:
Date: 2026-05-24 14:11:07
Version: 10.06
Tip: To override a DTO option, remove "//" prefix before updating
BaseUrl: https://localhost:5001

//GlobalNamespace: 
MakePropertiesOptional: True
//AddServiceStackTypes: True
//AddResponseStatus: False
//AddImplicitVersion: 
//AddDescriptionAsComments: True
//IncludeTypes: 
//ExcludeTypes: 
//DefaultImports: 
*/

// @ts-nocheck

export interface IReturn<T>
{
    createResponse(): T;
}

export interface IReturnVoid
{
    createResponse(): void;
}

export interface IGet
{
}

export interface IHasSessionId
{
    sessionId?: string;
}

export interface IHasBearerToken
{
    bearerToken?: string;
}

export interface ICreateDb<Table>
{
}

export interface IPatchDb<Table>
{
}

export interface IDeleteDb<Table>
{
}

export interface IPost
{
}

export interface IPut
{
}

export interface IDelete
{
}

// @DataContract
export class QueryBase
{
    // @DataMember(Order=1)
    public skip?: number;

    // @DataMember(Order=2)
    public take?: number;

    // @DataMember(Order=3)
    public orderBy?: string;

    // @DataMember(Order=4)
    public orderByDesc?: string;

    // @DataMember(Order=5)
    public include?: string;

    // @DataMember(Order=6)
    public fields?: string;

    // @DataMember(Order=7)
    public meta?: { [index:string]: string; };

    public constructor(init?: Partial<QueryBase>) { (Object as any).assign(this, init); }
}

export class QueryDb<T> extends QueryBase
{

    public constructor(init?: Partial<QueryDb<T>>) { super(init); (Object as any).assign(this, init); }
}

// @DataContract
export class AuditBase
{
    // @DataMember(Order=1)
    public createdDate?: string;

    // @DataMember(Order=2)
    // @Required()
    public createdBy?: string;

    // @DataMember(Order=3)
    public modifiedDate?: string;

    // @DataMember(Order=4)
    // @Required()
    public modifiedBy?: string;

    // @DataMember(Order=5)
    public deletedDate?: string;

    // @DataMember(Order=6)
    public deletedBy?: string;

    public constructor(init?: Partial<AuditBase>) { (Object as any).assign(this, init); }
}

export enum CourseLevel
{
    Beginner = 'Beginner',
    Intermediate = 'Intermediate',
    Advanced = 'Advanced',
}

export enum CourseStatus
{
    Draft = 'Draft',
    PendingReview = 'PendingReview',
    Published = 'Published',
    Rejected = 'Rejected',
    Archived = 'Archived',
}

export class Course extends AuditBase
{
    public id?: number;
    public slug?: string;
    public title?: string;
    public tagline?: string;
    public description?: string;
    public category?: string;
    public level?: CourseLevel;
    public language?: string;
    public price?: number;
    public salePrice?: number;
    public thumbnailUrl?: string;
    public previewVideoUrl?: string;
    public status?: CourseStatus;
    public reviewNote?: string;

    public constructor(init?: Partial<Course>) { super(init); (Object as any).assign(this, init); }
}

export class Enrollment extends AuditBase
{
    public id?: number;
    // @References("typeof(MyProject.ServiceModel.Course)")
    public courseId?: number;

    public studentId?: string;
    public progressPercent?: number;
    public completedDate?: string;
    public certificateUrl?: string;

    public constructor(init?: Partial<Enrollment>) { super(init); (Object as any).assign(this, init); }
}

export class LessonProgress extends AuditBase
{
    public id?: number;
    // @References("typeof(MyProject.ServiceModel.Enrollment)")
    public enrollmentId?: number;

    // @References("typeof(MyProject.ServiceModel.Lesson)")
    public lessonId?: number;

    public isCompleted?: boolean;
    public lastPositionSeconds?: number;
    public completedDate?: string;

    public constructor(init?: Partial<LessonProgress>) { super(init); (Object as any).assign(this, init); }
}

export enum LessonType
{
    Video = 'Video',
    Article = 'Article',
    Document = 'Document',
    Quiz = 'Quiz',
}

export class Lesson extends AuditBase
{
    public id?: number;
    // @References("typeof(MyProject.ServiceModel.Course)")
    public courseId?: number;

    // @References("typeof(MyProject.ServiceModel.CourseSection)")
    public sectionId?: number;

    public title?: string;
    public type?: LessonType;
    public contentUrl?: string;
    public durationSeconds?: number;
    public isPreview?: boolean;
    public sortOrder?: number;

    public constructor(init?: Partial<Lesson>) { super(init); (Object as any).assign(this, init); }
}

export class LessonResource
{
    public id?: number;
    public lessonId?: number;
    // @Required()
    public name?: string;

    public url?: string;
    public resourceType?: string;
    public fileSizeBytes?: number;
    public displayOrder?: number;
    public createdDate?: string;

    public constructor(init?: Partial<LessonResource>) { (Object as any).assign(this, init); }
}

export class Notification
{
    public id?: number;
    public userId?: string;
    public title?: string;
    public message?: string;
    public notificationType?: string;
    public isRead?: boolean;
    public createdDate?: string;
    public readDate?: string;

    public constructor(init?: Partial<Notification>) { (Object as any).assign(this, init); }
}

export class Payment
{
    public id?: number;
    public studentId?: number;
    public courseId?: number;
    public amount?: number;
    public discountAmount?: number;
    public finalAmount?: number;
    public couponCode?: string;
    // @Required()
    public paymentMethod?: string;

    public status?: string;
    public transactionId?: string;
    public receiptUrl?: string;
    public createdDate?: string;
    public paidDate?: string;
    public notes?: string;

    public constructor(init?: Partial<Payment>) { (Object as any).assign(this, init); }
}

export enum DiscountType
{
    Percent = 'Percent',
    FixedAmount = 'FixedAmount',
}

export class Coupon extends AuditBase
{
    public id?: number;
    public code?: string;
    public discountType?: DiscountType;
    public discountValue?: number;
    public minimumOrderValue?: number;
    public activeFrom?: string;
    public activeTo?: string;
    public usageLimit?: number;
    public usedCount?: number;
    public isActive?: boolean;

    public constructor(init?: Partial<Coupon>) { super(init); (Object as any).assign(this, init); }
}

export class Quiz
{
    public id?: number;
    public lessonId?: number;
    // @Required()
    public title?: string;

    public description?: string;
    public timeLimit?: number;
    public passingPercentage?: number;
    public allowRetake?: boolean;
    public averageScore?: number;
    public totalAttempts?: number;
    public createdDate?: string;
    public createdBy?: string;

    public constructor(init?: Partial<Quiz>) { (Object as any).assign(this, init); }
}

export class QuizQuestion
{
    public id?: number;
    public quizId?: number;
    // @Required()
    public questionText?: string;

    // @Required()
    public questionType?: string;

    public points?: number;
    public displayOrder?: number;
    public explanationText?: string;

    public constructor(init?: Partial<QuizQuestion>) { (Object as any).assign(this, init); }
}

export class QuizAnswerOption
{
    public id?: number;
    public questionId?: number;
    // @Required()
    public answerText?: string;

    public isCorrect?: boolean;
    public displayOrder?: number;

    public constructor(init?: Partial<QuizAnswerOption>) { (Object as any).assign(this, init); }
}

export class QuizAttempt
{
    public id?: number;
    public quizId?: number;
    public studentId?: number;
    public score?: number;
    public secondsTaken?: number;
    public isPassed?: boolean;
    public attemptedDate?: string;

    public constructor(init?: Partial<QuizAttempt>) { (Object as any).assign(this, init); }
}

export class Review
{
    public id?: number;
    public courseId?: number;
    public studentId?: number;
    public rating?: number;
    // @Required()
    public reviewText?: string;

    public helpfulCount?: number;
    public unhelpfulCount?: number;
    public isVerifiedPurchase?: boolean;
    public isApproved?: boolean;
    public createdDate?: string;
    public updatedDate?: string;

    public constructor(init?: Partial<Review>) { (Object as any).assign(this, init); }
}

export class LessonQuestion
{
    public id?: number;
    public lessonId?: number;
    public studentId?: number;
    // @Required()
    public questionText?: string;

    public answerCount?: number;
    public viewCount?: number;
    public isAnswered?: boolean;
    public createdDate?: string;

    public constructor(init?: Partial<LessonQuestion>) { (Object as any).assign(this, init); }
}

export class LessonAnswer
{
    public id?: number;
    public questionId?: number;
    public studentId?: number;
    // @Required()
    public answerText?: string;

    public isCorrectAnswer?: boolean;
    public isInstructorAnswer?: boolean;
    public helpfulCount?: number;
    public createdDate?: string;

    public constructor(init?: Partial<LessonAnswer>) { (Object as any).assign(this, init); }
}

export class QueryData<T> extends QueryBase
{

    public constructor(init?: Partial<QueryData<T>>) { super(init); (Object as any).assign(this, init); }
}

export class WishlistItem
{
    public id?: number;
    public courseId?: number;
    public userId?: string;
    public createdDate?: string;

    public constructor(init?: Partial<WishlistItem>) { (Object as any).assign(this, init); }
}

// @DataContract
export class AiContent
{
    /** @description The type of the content part. */
    // @DataMember(Name="type")
    public type?: string;

    public constructor(init?: Partial<AiContent>) { (Object as any).assign(this, init); }
}

/** @description The tool calls generated by the model, such as function calls. */
// @DataContract
export class ToolCall
{
    /** @description The ID of the tool call. */
    // @DataMember(Name="id")
    public id?: string;

    /** @description The type of the tool. Currently, only `function` is supported. */
    // @DataMember(Name="type")
    public type?: string;

    /** @description The function that the model called. */
    // @DataMember(Name="function")
    public function?: string;

    public constructor(init?: Partial<ToolCall>) { (Object as any).assign(this, init); }
}

/** @description A list of messages comprising the conversation so far. */
// @DataContract
export class AiMessage
{
    /** @description The contents of the message. */
    // @DataMember(Name="content")
    public content?: AiContent[];

    /** @description The role of the author of this message. Valid values are `system`, `user`, `assistant` and `tool`. */
    // @DataMember(Name="role")
    public role?: string;

    /** @description An optional name for the participant. Provides the model information to differentiate between participants of the same role. */
    // @DataMember(Name="name")
    public name?: string;

    /** @description The tool calls generated by the model, such as function calls. */
    // @DataMember(Name="tool_calls")
    public tool_calls?: ToolCall[];

    /** @description Tool call that this message is responding to. */
    // @DataMember(Name="tool_call_id")
    public tool_call_id?: string;

    public constructor(init?: Partial<AiMessage>) { (Object as any).assign(this, init); }
}

/** @description Parameters for audio output. Required when audio output is requested with modalities: [audio] */
// @DataContract
export class AiChatAudio
{
    /** @description Specifies the output audio format. Must be one of wav, mp3, flac, opus, or pcm16. */
    // @DataMember(Name="format")
    public format?: string;

    /** @description The voice the model uses to respond. Supported voices are alloy, ash, ballad, coral, echo, fable, nova, onyx, sage, and shimmer. */
    // @DataMember(Name="voice")
    public voice?: string;

    public constructor(init?: Partial<AiChatAudio>) { (Object as any).assign(this, init); }
}

export enum ResponseFormat
{
    Text = 'text',
    JsonObject = 'json_object',
}

// @DataContract
export class AiResponseFormat
{
    /** @description An object specifying the format that the model must output. Compatible with GPT-4 Turbo and all GPT-3.5 Turbo models newer than gpt-3.5-turbo-1106. */
    // @DataMember(Name="response_format")
    public response_format?: ResponseFormat;

    public constructor(init?: Partial<AiResponseFormat>) { (Object as any).assign(this, init); }
}

export enum ToolType
{
    Function = 'function',
}

// @DataContract
export class Tool
{
    /** @description The type of the tool. Currently, only function is supported. */
    // @DataMember(Name="type")
    public type?: ToolType;

    public constructor(init?: Partial<Tool>) { (Object as any).assign(this, init); }
}

export enum RoomType
{
    Single = 'Single',
    Double = 'Double',
    Queen = 'Queen',
    Twin = 'Twin',
    Suite = 'Suite',
}

export class User
{
    public id?: string;
    public userName?: string;
    public firstName?: string;
    public lastName?: string;
    public displayName?: string;
    public profileUrl?: string;

    public constructor(init?: Partial<User>) { (Object as any).assign(this, init); }
}

/** @description Booking Details */
export class Booking extends AuditBase
{
    public id?: number;
    public name?: string;
    public roomType?: RoomType;
    public roomNumber?: number;
    public bookingStartDate?: string;
    public bookingEndDate?: string;
    public cost?: number;
    public notes?: string;
    public cancelled?: boolean;
    public employee?: User;

    public constructor(init?: Partial<Booking>) { super(init); (Object as any).assign(this, init); }
}

export enum OrderStatus
{
    Pending = 'Pending',
    Success = 'Success',
    Failed = 'Failed',
    Refunded = 'Refunded',
}

export class Order extends AuditBase
{
    public id?: number;
    public studentId?: string;
    public total?: number;
    public currency?: string;
    public paymentProvider?: string;
    public status?: OrderStatus;
    public providerTransactionId?: string;

    public constructor(init?: Partial<Order>) { super(init); (Object as any).assign(this, init); }
}

export class CourseSection extends AuditBase
{
    public id?: number;
    // @References("typeof(MyProject.ServiceModel.Course)")
    public courseId?: number;

    public title?: string;
    public summary?: string;
    public sortOrder?: number;

    public constructor(init?: Partial<CourseSection>) { super(init); (Object as any).assign(this, init); }
}

// @DataContract
export class ResponseError
{
    // @DataMember(Order=1)
    public errorCode?: string;

    // @DataMember(Order=2)
    public fieldName?: string;

    // @DataMember(Order=3)
    public message?: string;

    // @DataMember(Order=4)
    public meta?: { [index:string]: string; };

    public constructor(init?: Partial<ResponseError>) { (Object as any).assign(this, init); }
}

// @DataContract
export class ResponseStatus
{
    // @DataMember(Order=1)
    public errorCode?: string;

    // @DataMember(Order=2)
    public message?: string;

    // @DataMember(Order=3)
    public stackTrace?: string;

    // @DataMember(Order=4)
    public errors?: ResponseError[];

    // @DataMember(Order=5)
    public meta?: { [index:string]: string; };

    public constructor(init?: Partial<ResponseStatus>) { (Object as any).assign(this, init); }
}

// @DataContract
export class QueryResponse<T>
{
    // @DataMember(Order=1)
    public offset?: number;

    // @DataMember(Order=2)
    public total?: number;

    // @DataMember(Order=3)
    public results?: T[] = [];

    // @DataMember(Order=4)
    public meta?: { [index:string]: string; };

    // @DataMember(Order=5)
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<QueryResponse<T>>) { (Object as any).assign(this, init); }
}

export class Forecast implements IGet
{
    public date?: string;
    public temperatureC?: number;
    public summary?: string;
    public temperatureF?: number;

    public constructor(init?: Partial<Forecast>) { (Object as any).assign(this, init); }
}

/** @description Annotations for the message, when applicable, as when using the web search tool. */
// @DataContract
export class UrlCitation
{
    /** @description The index of the last character of the URL citation in the message. */
    // @DataMember(Name="end_index")
    public end_index?: number;

    /** @description The index of the first character of the URL citation in the message. */
    // @DataMember(Name="start_index")
    public start_index?: number;

    /** @description The title of the web resource. */
    // @DataMember(Name="title")
    public title?: string;

    /** @description The URL of the web resource. */
    // @DataMember(Name="url")
    public url?: string;

    public constructor(init?: Partial<UrlCitation>) { (Object as any).assign(this, init); }
}

/** @description Annotations for the message, when applicable, as when using the web search tool. */
// @DataContract
export class ChoiceAnnotation
{
    /** @description The type of the URL citation. Always url_citation. */
    // @DataMember(Name="type")
    public type?: string;

    /** @description A URL citation when using web search. */
    // @DataMember(Name="url_citation")
    public url_citation?: UrlCitation;

    public constructor(init?: Partial<ChoiceAnnotation>) { (Object as any).assign(this, init); }
}

/** @description If the audio output modality is requested, this object contains data about the audio response from the model. */
// @DataContract
export class ChoiceAudio
{
    /** @description Base64 encoded audio bytes generated by the model, in the format specified in the request. */
    // @DataMember(Name="data")
    public data?: string;

    /** @description The Unix timestamp (in seconds) for when this audio response will no longer be accessible on the server for use in multi-turn conversations. */
    // @DataMember(Name="expires_at")
    public expires_at?: number;

    /** @description Unique identifier for this audio response. */
    // @DataMember(Name="id")
    public id?: string;

    /** @description Transcript of the audio generated by the model. */
    // @DataMember(Name="transcript")
    public transcript?: string;

    public constructor(init?: Partial<ChoiceAudio>) { (Object as any).assign(this, init); }
}

// @DataContract
export class ChoiceMessage
{
    /** @description The contents of the message. */
    // @DataMember(Name="content")
    public content?: string;

    /** @description The refusal message generated by the model. */
    // @DataMember(Name="refusal")
    public refusal?: string;

    /** @description The reasoning process used by the model. */
    // @DataMember(Name="reasoning")
    public reasoning?: string;

    /** @description The role of the author of this message. */
    // @DataMember(Name="role")
    public role?: string;

    /** @description Annotations for the message, when applicable, as when using the web search tool. */
    // @DataMember(Name="annotations")
    public annotations?: ChoiceAnnotation[];

    /** @description If the audio output modality is requested, this object contains data about the audio response from the model. */
    // @DataMember(Name="audio")
    public audio?: ChoiceAudio;

    /** @description The tool calls generated by the model, such as function calls. */
    // @DataMember(Name="tool_calls")
    public tool_calls?: ToolCall[];

    public constructor(init?: Partial<ChoiceMessage>) { (Object as any).assign(this, init); }
}

// @DataContract
export class Choice
{
    /** @description The reason the model stopped generating tokens. This will be stop if the model hit a natural stop point or a provided stop sequence, length if the maximum number of tokens specified in the request was reached, content_filter if content was omitted due to a flag from our content filters, tool_calls if the model called a tool */
    // @DataMember(Name="finish_reason")
    public finish_reason?: string;

    /** @description The index of the choice in the list of choices. */
    // @DataMember(Name="index")
    public index?: number;

    /** @description A chat completion message generated by the model. */
    // @DataMember(Name="message")
    public message?: ChoiceMessage;

    public constructor(init?: Partial<Choice>) { (Object as any).assign(this, init); }
}

/** @description Usage statistics for the completion request. */
// @DataContract
export class AiCompletionUsage
{
    /** @description When using Predicted Outputs, the number of tokens in the prediction that appeared in the completion. */
    // @DataMember(Name="accepted_prediction_tokens")
    public accepted_prediction_tokens?: number;

    /** @description Audio input tokens generated by the model. */
    // @DataMember(Name="audio_tokens")
    public audio_tokens?: number;

    /** @description Tokens generated by the model for reasoning. */
    // @DataMember(Name="reasoning_tokens")
    public reasoning_tokens?: number;

    /** @description When using Predicted Outputs, the number of tokens in the prediction that did not appear in the completion. */
    // @DataMember(Name="rejected_prediction_tokens")
    public rejected_prediction_tokens?: number;

    public constructor(init?: Partial<AiCompletionUsage>) { (Object as any).assign(this, init); }
}

/** @description Breakdown of tokens used in the prompt. */
// @DataContract
export class AiPromptUsage
{
    /** @description When using Predicted Outputs, the number of tokens in the prediction that appeared in the completion. */
    // @DataMember(Name="accepted_prediction_tokens")
    public accepted_prediction_tokens?: number;

    /** @description Audio input tokens present in the prompt. */
    // @DataMember(Name="audio_tokens")
    public audio_tokens?: number;

    /** @description Cached tokens present in the prompt. */
    // @DataMember(Name="cached_tokens")
    public cached_tokens?: number;

    public constructor(init?: Partial<AiPromptUsage>) { (Object as any).assign(this, init); }
}

/** @description Usage statistics for the completion request. */
// @DataContract
export class AiUsage
{
    /** @description Number of tokens in the generated completion. */
    // @DataMember(Name="completion_tokens")
    public completion_tokens?: number;

    /** @description Number of tokens in the prompt. */
    // @DataMember(Name="prompt_tokens")
    public prompt_tokens?: number;

    /** @description Total number of tokens used in the request (prompt + completion). */
    // @DataMember(Name="total_tokens")
    public total_tokens?: number;

    /** @description Breakdown of tokens used in a completion. */
    // @DataMember(Name="completion_tokens_details")
    public completion_tokens_details?: AiCompletionUsage;

    /** @description Breakdown of tokens used in the prompt. */
    // @DataMember(Name="prompt_tokens_details")
    public prompt_tokens_details?: AiPromptUsage;

    public constructor(init?: Partial<AiUsage>) { (Object as any).assign(this, init); }
}

/** @description Text content part */
// @DataContract
export class AiTextContent extends AiContent
{
    /** @description The text content. */
    // @DataMember(Name="text")
    public text?: string;

    public constructor(init?: Partial<AiTextContent>) { super(init); (Object as any).assign(this, init); }
}

// @DataContract
export class AiImageUrl
{
    /** @description Either a URL of the image or the base64 encoded image data. */
    // @DataMember(Name="url")
    public url?: string;

    public constructor(init?: Partial<AiImageUrl>) { (Object as any).assign(this, init); }
}

/** @description Image content part */
// @DataContract
export class AiImageContent extends AiContent
{
    /** @description The image for this content. */
    // @DataMember(Name="image_url")
    public image_url?: AiImageUrl;

    public constructor(init?: Partial<AiImageContent>) { super(init); (Object as any).assign(this, init); }
}

/** @description Audio content part */
// @DataContract
export class AiInputAudio
{
    /** @description URL or Base64 encoded audio data. */
    // @DataMember(Name="data")
    public data?: string;

    /** @description The format of the encoded audio data. Currently supports 'wav' and 'mp3'. */
    // @DataMember(Name="format")
    public format?: string;

    public constructor(init?: Partial<AiInputAudio>) { (Object as any).assign(this, init); }
}

/** @description Audio content part */
// @DataContract
export class AiAudioContent extends AiContent
{
    /** @description The audio input for this content. */
    // @DataMember(Name="input_audio")
    public input_audio?: AiInputAudio;

    public constructor(init?: Partial<AiAudioContent>) { super(init); (Object as any).assign(this, init); }
}

/** @description File content part */
// @DataContract
export class AiFile
{
    /** @description The URL or base64 encoded file data, used when passing the file to the model as a string. */
    // @DataMember(Name="file_data")
    public file_data?: string;

    /** @description The name of the file, used when passing the file to the model as a string. */
    // @DataMember(Name="filename")
    public filename?: string;

    /** @description The ID of an uploaded file to use as input. */
    // @DataMember(Name="file_id")
    public file_id?: string;

    public constructor(init?: Partial<AiFile>) { (Object as any).assign(this, init); }
}

/** @description File content part */
// @DataContract
export class AiFileContent extends AiContent
{
    /** @description The file input for this content. */
    // @DataMember(Name="file")
    public file?: AiFile;

    public constructor(init?: Partial<AiFileContent>) { super(init); (Object as any).assign(this, init); }
}

export class AdminDashboardResponse
{
    public totalStudents?: number;
    public totalInstructors?: number;
    public totalCourses?: number;
    public activeCourses?: number;
    public pendingCourses?: number;
    public totalEnrollments?: number;
    public completedEnrollments?: number;
    public revenueThisMonth?: number;
    public revenueLastMonth?: number;
    public lifetimeRevenue?: number;
    public pendingReviews?: number;
    public activeUsers?: number;
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<AdminDashboardResponse>) { (Object as any).assign(this, init); }
}

export class QueryCourseStatisticsResponse
{
    public courseId?: number;
    public courseTitle?: string;
    public enrollments?: number;
    public revenue?: number;
    public averageRating?: number;
    public completionRate?: number;
    public newStudents?: number;
    public returningStudents?: number;
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<QueryCourseStatisticsResponse>) { (Object as any).assign(this, init); }
}

export class QueryEnrollmentActivityResponse
{
    public totalEnrollments?: number;
    public newEnrollments?: number;
    public completedEnrollments?: number;
    public cancelledEnrollments?: number;
    public totalRevenue?: number;
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<QueryEnrollmentActivityResponse>) { (Object as any).assign(this, init); }
}

export class QueryUserActivityResponse
{
    public activeStudents?: number;
    public activeInstructors?: number;
    public newRegistrations?: number;
    public returningUsers?: number;
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<QueryUserActivityResponse>) { (Object as any).assign(this, init); }
}

// @DataContract
export class IdResponse
{
    // @DataMember(Order=1)
    public id?: string;

    // @DataMember(Order=2)
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<IdResponse>) { (Object as any).assign(this, init); }
}

export class GetLessonResponse
{
    public result?: Lesson;
    public resources?: LessonResource[] = [];
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<GetLessonResponse>) { (Object as any).assign(this, init); }
}

export class HelloResponse
{
    public result?: string;

    public constructor(init?: Partial<HelloResponse>) { (Object as any).assign(this, init); }
}

export class GetPaymentResponse
{
    public result?: Payment;
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<GetPaymentResponse>) { (Object as any).assign(this, init); }
}

export class CreatePaymentResponse
{
    public paymentId?: number;
    public paymentUrl?: string;
    public transactionId?: string;
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<CreatePaymentResponse>) { (Object as any).assign(this, init); }
}

export class ValidateCouponResponse
{
    public isValid?: boolean;
    public coupon?: Coupon;
    public discountAmount?: number;
    public message?: string;
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<ValidateCouponResponse>) { (Object as any).assign(this, init); }
}

export class GetQuizResponse
{
    public result?: Quiz;
    public questions?: QuizQuestion[] = [];
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<GetQuizResponse>) { (Object as any).assign(this, init); }
}

export class SubmitQuizAttemptResponse
{
    public attemptId?: number;
    public score?: number;
    public isPassed?: boolean;
    public answerCorrectness?: { [index:number]: boolean; } = {};
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<SubmitQuizAttemptResponse>) { (Object as any).assign(this, init); }
}

export class GetQuizAttemptResponse
{
    public result?: QuizAttempt;
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<GetQuizAttemptResponse>) { (Object as any).assign(this, init); }
}

// @DataContract
export class RegisterResponse implements IHasSessionId, IHasBearerToken
{
    // @DataMember(Order=1)
    public userId?: string;

    // @DataMember(Order=2)
    public sessionId?: string;

    // @DataMember(Order=3)
    public userName?: string;

    // @DataMember(Order=4)
    public referrerUrl?: string;

    // @DataMember(Order=5)
    public bearerToken?: string;

    // @DataMember(Order=6)
    public refreshToken?: string;

    // @DataMember(Order=7)
    public refreshTokenExpiry?: string;

    // @DataMember(Order=8)
    public roles?: string[];

    // @DataMember(Order=9)
    public permissions?: string[];

    // @DataMember(Order=10)
    public redirectUrl?: string;

    // @DataMember(Order=11)
    public responseStatus?: ResponseStatus;

    // @DataMember(Order=12)
    public meta?: { [index:string]: string; };

    public constructor(init?: Partial<RegisterResponse>) { (Object as any).assign(this, init); }
}

export class GetReviewResponse
{
    public result?: Review;
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<GetReviewResponse>) { (Object as any).assign(this, init); }
}

export class Todo
{
    public id?: number;
    public text?: string;
    public isFinished?: boolean;

    public constructor(init?: Partial<Todo>) { (Object as any).assign(this, init); }
}

// @DataContract
export class ChatResponse
{
    /** @description A unique identifier for the chat completion. */
    // @DataMember(Name="id")
    public id?: string;

    /** @description A list of chat completion choices. Can be more than one if n is greater than 1. */
    // @DataMember(Name="choices")
    public choices?: Choice[] = [];

    /** @description The Unix timestamp (in seconds) of when the chat completion was created. */
    // @DataMember(Name="created")
    public created?: number;

    /** @description The model used for the chat completion. */
    // @DataMember(Name="model")
    public model?: string;

    /** @description This fingerprint represents the backend configuration that the model runs with. */
    // @DataMember(Name="system_fingerprint")
    public system_fingerprint?: string;

    /** @description The object type, which is always chat.completion. */
    // @DataMember(Name="object")
    public object?: string;

    /** @description Specifies the processing type used for serving the request. */
    // @DataMember(Name="service_tier")
    public service_tier?: string;

    /** @description Usage statistics for the completion request. */
    // @DataMember(Name="usage")
    public usage?: AiUsage;

    /** @description The provider used for the chat completion. */
    // @DataMember(Name="provider")
    public provider?: string;

    /** @description Set of 16 key-value pairs that can be attached to an object. This can be useful for storing additional information about the object in a structured format. */
    // @DataMember(Name="metadata")
    public metadata?: { [index:string]: string; };

    // @DataMember(Name="responseStatus")
    public responseStatus?: ResponseStatus;

    public constructor(init?: Partial<ChatResponse>) { (Object as any).assign(this, init); }
}

// @DataContract
export class AuthenticateResponse implements IHasSessionId, IHasBearerToken
{
    // @DataMember(Order=1)
    public userId?: string;

    // @DataMember(Order=2)
    public sessionId?: string;

    // @DataMember(Order=3)
    public userName?: string;

    // @DataMember(Order=4)
    public displayName?: string;

    // @DataMember(Order=5)
    public referrerUrl?: string;

    // @DataMember(Order=6)
    public bearerToken?: string;

    // @DataMember(Order=7)
    public refreshToken?: string;

    // @DataMember(Order=8)
    public refreshTokenExpiry?: string;

    // @DataMember(Order=9)
    public profileUrl?: string;

    // @DataMember(Order=10)
    public roles?: string[];

    // @DataMember(Order=11)
    public permissions?: string[];

    // @DataMember(Order=12)
    public authProvider?: string;

    // @DataMember(Order=13)
    public responseStatus?: ResponseStatus;

    // @DataMember(Order=14)
    public meta?: { [index:string]: string; };

    public constructor(init?: Partial<AuthenticateResponse>) { (Object as any).assign(this, init); }
}

// @ValidateRequest(Validator="HasRole(`Admin`)")
export class GetAdminDashboard implements IReturn<AdminDashboardResponse>
{
    public fromDate?: string;
    public toDate?: string;

    public constructor(init?: Partial<GetAdminDashboard>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'GetAdminDashboard'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new AdminDashboardResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Admin`)")
export class QueryCourseStatistics implements IReturn<QueryCourseStatisticsResponse>
{
    public courseId?: number;
    public fromDate?: string;
    public toDate?: string;

    public constructor(init?: Partial<QueryCourseStatistics>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryCourseStatistics'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new QueryCourseStatisticsResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Admin`)")
export class QueryEnrollmentActivity implements IReturn<QueryEnrollmentActivityResponse>
{
    public fromDate?: string;
    public toDate?: string;

    public constructor(init?: Partial<QueryEnrollmentActivity>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryEnrollmentActivity'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new QueryEnrollmentActivityResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Admin`)")
export class QueryUserActivity implements IReturn<QueryUserActivityResponse>
{
    public fromDate?: string;
    public toDate?: string;

    public constructor(init?: Partial<QueryUserActivity>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryUserActivity'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new QueryUserActivityResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class QueryCourses extends QueryDb<Course> implements IReturn<QueryResponse<Course>>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<QueryCourses>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryCourses'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<Course>(); }
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class CreateCourse implements IReturn<IdResponse>, ICreateDb<Course>
{
    // @Validate(Validator="NotEmpty")
    public slug?: string;

    // @Validate(Validator="NotEmpty")
    public title?: string;

    // @Validate(Validator="NotEmpty")
    public tagline?: string;

    // @Validate(Validator="NotEmpty")
    public description?: string;

    // @Validate(Validator="NotEmpty")
    public category?: string;

    public level?: CourseLevel;
    // @Validate(Validator="NotEmpty")
    public language?: string;

    // @Validate(Validator="GreaterThanOrEqual(0)")
    public price?: number;

    // @Validate(Validator="GreaterThanOrEqual(0)")
    public salePrice?: number;

    public thumbnailUrl?: string;
    public previewVideoUrl?: string;
    public status?: CourseStatus;
    public reviewNote?: string;

    public constructor(init?: Partial<CreateCourse>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateCourse'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class UpdateCourse implements IReturn<IdResponse>, IPatchDb<Course>
{
    public id?: number;
    public slug?: string;
    public title?: string;
    public tagline?: string;
    public description?: string;
    public category?: string;
    public level?: CourseLevel;
    public language?: string;
    // @Validate(Validator="GreaterThanOrEqual(0)")
    public price?: number;

    // @Validate(Validator="GreaterThanOrEqual(0)")
    public salePrice?: number;

    public thumbnailUrl?: string;
    public previewVideoUrl?: string;
    public status?: CourseStatus;
    public reviewNote?: string;

    public constructor(init?: Partial<UpdateCourse>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'UpdateCourse'; }
    public getMethod() { return 'PATCH'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Admin`)")
// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class DeleteCourse implements IReturnVoid, IDeleteDb<Course>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<DeleteCourse>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'DeleteCourse'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() {}
}

// @ValidateRequest(Validator="IsAuthenticated")
export class QueryEnrollments extends QueryDb<Enrollment> implements IReturn<QueryResponse<Enrollment>>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<QueryEnrollments>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryEnrollments'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<Enrollment>(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class CreateEnrollment implements IReturn<IdResponse>, ICreateDb<Enrollment>
{
    public courseId?: number;
    // @Validate(Validator="NotEmpty")
    public studentId?: string;

    // @Validate(Validator="InclusiveBetween(0,100)")
    public progressPercent?: number;

    public completedDate?: string;
    public certificateUrl?: string;

    public constructor(init?: Partial<CreateEnrollment>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateEnrollment'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class UpdateEnrollment implements IReturn<IdResponse>, IPatchDb<Enrollment>
{
    public id?: number;
    public courseId?: number;
    public studentId?: string;
    // @Validate(Validator="InclusiveBetween(0,100)")
    public progressPercent?: number;

    public completedDate?: string;
    public certificateUrl?: string;

    public constructor(init?: Partial<UpdateEnrollment>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'UpdateEnrollment'; }
    public getMethod() { return 'PATCH'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Admin`)")
// @ValidateRequest(Validator="IsAuthenticated")
export class DeleteEnrollment implements IReturnVoid, IDeleteDb<Enrollment>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<DeleteEnrollment>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'DeleteEnrollment'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() {}
}

// @ValidateRequest(Validator="IsAuthenticated")
export class QueryLessonProgresses extends QueryDb<LessonProgress> implements IReturn<QueryResponse<LessonProgress>>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<QueryLessonProgresses>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryLessonProgresses'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<LessonProgress>(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class CreateLessonProgress implements IReturn<IdResponse>, ICreateDb<LessonProgress>
{
    public enrollmentId?: number;
    public lessonId?: number;
    public isCompleted?: boolean;
    public lastPositionSeconds?: number;
    public completedDate?: string;

    public constructor(init?: Partial<CreateLessonProgress>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateLessonProgress'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class UpdateLessonProgress implements IReturn<IdResponse>, IPatchDb<LessonProgress>
{
    public id?: number;
    public enrollmentId?: number;
    public lessonId?: number;
    public isCompleted?: boolean;
    public lastPositionSeconds?: number;
    public completedDate?: string;

    public constructor(init?: Partial<UpdateLessonProgress>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'UpdateLessonProgress'; }
    public getMethod() { return 'PATCH'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Admin`)")
// @ValidateRequest(Validator="IsAuthenticated")
export class DeleteLessonProgress implements IReturnVoid, IDeleteDb<LessonProgress>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<DeleteLessonProgress>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'DeleteLessonProgress'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() {}
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class QueryLessons extends QueryDb<Lesson> implements IReturn<QueryResponse<Lesson>>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<QueryLessons>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryLessons'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<Lesson>(); }
}

export class GetLesson implements IReturn<GetLessonResponse>, IGet
{
    public id?: number;

    public constructor(init?: Partial<GetLesson>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'GetLesson'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new GetLessonResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class CreateLesson implements IReturn<IdResponse>, ICreateDb<Lesson>
{
    public courseId?: number;
    public sectionId?: number;
    // @Validate(Validator="NotEmpty")
    public title?: string;

    public type?: LessonType;
    public contentUrl?: string;
    // @Validate(Validator="GreaterThanOrEqual(0)")
    public durationSeconds?: number;

    public isPreview?: boolean;
    // @Validate(Validator="GreaterThanOrEqual(0)")
    public sortOrder?: number;

    public constructor(init?: Partial<CreateLesson>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateLesson'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class UpdateLesson implements IReturn<IdResponse>, IPatchDb<Lesson>
{
    public id?: number;
    public courseId?: number;
    public sectionId?: number;
    public title?: string;
    public type?: LessonType;
    public contentUrl?: string;
    // @Validate(Validator="GreaterThanOrEqual(0)")
    public durationSeconds?: number;

    public isPreview?: boolean;
    // @Validate(Validator="GreaterThanOrEqual(0)")
    public sortOrder?: number;

    public constructor(init?: Partial<UpdateLesson>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'UpdateLesson'; }
    public getMethod() { return 'PATCH'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class DeleteLesson implements IReturnVoid, IDeleteDb<Lesson>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<DeleteLesson>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'DeleteLesson'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() {}
}

export class CreateLessonResource implements IReturn<IdResponse>, ICreateDb<LessonResource>
{
    public lessonId?: number;
    // @Validate(Validator="NotEmpty")
    public name?: string;

    public url?: string;
    public resourceType?: string;
    public displayOrder?: number;

    public constructor(init?: Partial<CreateLessonResource>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateLessonResource'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

export class DeleteLessonResource implements IReturn<IdResponse>, IDeleteDb<LessonResource>
{
    // @Validate(Validator="GreaterThan(0)")
    public id?: number;

    public constructor(init?: Partial<DeleteLessonResource>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'DeleteLessonResource'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() { return new IdResponse(); }
}

// @Route("/hello/{Name}")
export class Hello implements IReturn<HelloResponse>, IGet
{
    public name?: string;

    public constructor(init?: Partial<Hello>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'Hello'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new HelloResponse(); }
}

export class GetWeatherForecast implements IReturn<Forecast[]>, IGet
{
    public date?: string;

    public constructor(init?: Partial<GetWeatherForecast>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'GetWeatherForecast'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new Array<Forecast>(); }
}

export class QueryNotifications extends QueryDb<Notification> implements IReturn<QueryResponse<Notification>>
{
    public userId?: string;
    public isRead?: boolean;

    public constructor(init?: Partial<QueryNotifications>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryNotifications'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<Notification>(); }
}

export class CreateNotification implements IReturn<IdResponse>, ICreateDb<Notification>
{
    // @Validate(Validator="NotEmpty")
    public userId?: string;

    // @Validate(Validator="NotEmpty")
    public title?: string;

    // @Validate(Validator="NotEmpty")
    public message?: string;

    public notificationType?: string;

    public constructor(init?: Partial<CreateNotification>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateNotification'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

export class UpdateNotification implements IReturn<IdResponse>, IPatchDb<Notification>
{
    public id?: number;
    public isRead?: boolean;

    public constructor(init?: Partial<UpdateNotification>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'UpdateNotification'; }
    public getMethod() { return 'PATCH'; }
    public createResponse() { return new IdResponse(); }
}

export class DeleteNotification implements IReturnVoid, IDeleteDb<Notification>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<DeleteNotification>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'DeleteNotification'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() {}
}

export class MarkNotificationRead implements IReturn<IdResponse>
{
    public id?: number;
    public userId?: string;

    public constructor(init?: Partial<MarkNotificationRead>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'MarkNotificationRead'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

export class QueryPayments extends QueryDb<Payment> implements IReturn<QueryResponse<Payment>>
{
    public studentId?: number;
    public status?: string;

    public constructor(init?: Partial<QueryPayments>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryPayments'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<Payment>(); }
}

export class GetPayment implements IReturn<GetPaymentResponse>, IGet
{
    // @Validate(Validator="GreaterThan(0)")
    public id?: number;

    public constructor(init?: Partial<GetPayment>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'GetPayment'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new GetPaymentResponse(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class CreatePayment implements IReturn<CreatePaymentResponse>, ICreateDb<Payment>
{
    // @Validate(Validator="GreaterThan(0)")
    public courseId?: number;

    public amount?: number;
    public paymentMethod?: string;
    public couponCode?: string;

    public constructor(init?: Partial<CreatePayment>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreatePayment'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new CreatePaymentResponse(); }
}

export class PaymentCallback implements IReturnVoid
{
    public transactionId?: string;
    public status?: string;
    public callbackData?: { [index:string]: string; } = {};

    public constructor(init?: Partial<PaymentCallback>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'PaymentCallback'; }
    public getMethod() { return 'POST'; }
    public createResponse() {}
}

// @ValidateRequest(Validator="HasRole(`Admin`)")
export class QueryCoupons extends QueryDb<Coupon> implements IReturn<QueryResponse<Coupon>>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<QueryCoupons>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryCoupons'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<Coupon>(); }
}

// @ValidateRequest(Validator="HasRole(`Admin`)")
export class CreateCoupon implements IReturn<IdResponse>, ICreateDb<Coupon>
{
    // @Validate(Validator="NotEmpty")
    public code?: string;

    public discountType?: DiscountType;
    // @Validate(Validator="GreaterThan(0)")
    public discountValue?: number;

    public minimumOrderValue?: number;
    public activeFrom?: string;
    public activeTo?: string;
    public usageLimit?: number;
    public usedCount?: number;
    public isActive?: boolean;

    public constructor(init?: Partial<CreateCoupon>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateCoupon'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

export class ValidateCoupon implements IReturn<ValidateCouponResponse>, IGet
{
    public code?: string;
    public cartTotal?: number;

    public constructor(init?: Partial<ValidateCoupon>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'ValidateCoupon'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new ValidateCouponResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Admin`)")
export class UpdateCoupon implements IReturn<IdResponse>, IPatchDb<Coupon>
{
    public id?: number;
    public code?: string;
    public discountType?: DiscountType;
    // @Validate(Validator="GreaterThan(0)")
    public discountValue?: number;

    public minimumOrderValue?: number;
    public activeFrom?: string;
    public activeTo?: string;
    public usageLimit?: number;
    public usedCount?: number;
    public isActive?: boolean;

    public constructor(init?: Partial<UpdateCoupon>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'UpdateCoupon'; }
    public getMethod() { return 'PATCH'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Admin`)")
// @ValidateRequest(Validator="HasRole(`Admin`)")
export class DeleteCoupon implements IReturnVoid, IDeleteDb<Coupon>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<DeleteCoupon>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'DeleteCoupon'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() {}
}

export class QueryQuizzes extends QueryDb<Quiz> implements IReturn<QueryResponse<Quiz>>
{
    public courseId?: number;
    public lessonId?: number;

    public constructor(init?: Partial<QueryQuizzes>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryQuizzes'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<Quiz>(); }
}

export class GetQuiz implements IReturn<GetQuizResponse>, IGet
{
    // @Validate(Validator="GreaterThan(0)")
    public id?: number;

    public constructor(init?: Partial<GetQuiz>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'GetQuiz'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new GetQuizResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class CreateQuiz implements IReturn<IdResponse>, ICreateDb<Quiz>
{
    // @Validate(Validator="GreaterThan(0)")
    public lessonId?: number;

    // @Validate(Validator="NotEmpty")
    public title?: string;

    public description?: string;
    public timeLimit?: number;
    public passingPercentage?: number;
    public allowRetake?: boolean;

    public constructor(init?: Partial<CreateQuiz>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateQuiz'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class UpdateQuiz implements IReturn<IdResponse>, IPatchDb<Quiz>
{
    // @Validate(Validator="GreaterThan(0)")
    public id?: number;

    public title?: string;
    public description?: string;
    public timeLimit?: number;
    public passingPercentage?: number;
    public allowRetake?: boolean;

    public constructor(init?: Partial<UpdateQuiz>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'UpdateQuiz'; }
    public getMethod() { return 'PATCH'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class DeleteQuiz implements IReturn<IdResponse>, IDeleteDb<Quiz>
{
    // @Validate(Validator="GreaterThan(0)")
    public id?: number;

    public constructor(init?: Partial<DeleteQuiz>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'DeleteQuiz'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() { return new IdResponse(); }
}

export class CreateQuizQuestion implements IReturn<IdResponse>, ICreateDb<QuizQuestion>
{
    public quizId?: number;
    // @Validate(Validator="NotEmpty")
    public questionText?: string;

    public questionType?: string;
    public points?: number;
    public displayOrder?: number;
    public explanationText?: string;

    public constructor(init?: Partial<CreateQuizQuestion>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateQuizQuestion'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

export class CreateAnswerOption implements IReturn<IdResponse>, ICreateDb<QuizAnswerOption>
{
    public questionId?: number;
    // @Validate(Validator="NotEmpty")
    public answerText?: string;

    public isCorrect?: boolean;
    public displayOrder?: number;

    public constructor(init?: Partial<CreateAnswerOption>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateAnswerOption'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class SubmitQuizAttempt implements IReturn<SubmitQuizAttemptResponse>
{
    // @Validate(Validator="GreaterThan(0)")
    public quizId?: number;

    public answers?: { [index:number]: string; } = {};
    public secondsTaken?: number;

    public constructor(init?: Partial<SubmitQuizAttempt>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'SubmitQuizAttempt'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new SubmitQuizAttemptResponse(); }
}

export class QueryQuizAttempts extends QueryDb<QuizAttempt> implements IReturn<QueryResponse<QuizAttempt>>
{
    public quizId?: number;
    public studentId?: number;

    public constructor(init?: Partial<QueryQuizAttempts>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryQuizAttempts'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<QuizAttempt>(); }
}

export class GetQuizAttempt implements IReturn<GetQuizAttemptResponse>, IGet
{
    // @Validate(Validator="GreaterThan(0)")
    public id?: number;

    public constructor(init?: Partial<GetQuizAttempt>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'GetQuizAttempt'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new GetQuizAttemptResponse(); }
}

/** @description Sign Up */
// @Api(Description="Sign Up")
// @DataContract
export class Register implements IReturn<RegisterResponse>, IPost
{
    // @DataMember(Order=1)
    public userName?: string;

    // @DataMember(Order=2)
    public firstName?: string;

    // @DataMember(Order=3)
    public lastName?: string;

    // @DataMember(Order=4)
    public displayName?: string;

    // @DataMember(Order=5)
    public email?: string;

    // @DataMember(Order=6)
    public password?: string;

    // @DataMember(Order=7)
    public confirmPassword?: string;

    // @DataMember(Order=8)
    public autoLogin?: boolean;

    // @DataMember(Order=10)
    public errorView?: string;

    // @DataMember(Order=11)
    public meta?: { [index:string]: string; };

    public constructor(init?: Partial<Register>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'Register'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new RegisterResponse(); }
}

// @Route("/confirm-email")
export class ConfirmEmail implements IReturnVoid, IGet
{
    public userId?: string;
    public code?: string;
    public returnUrl?: string;

    public constructor(init?: Partial<ConfirmEmail>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'ConfirmEmail'; }
    public getMethod() { return 'GET'; }
    public createResponse() {}
}

export class QueryReviews extends QueryDb<Review> implements IReturn<QueryResponse<Review>>
{
    public courseId?: number;
    public studentId?: number;

    public constructor(init?: Partial<QueryReviews>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryReviews'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<Review>(); }
}

export class GetReview implements IReturn<GetReviewResponse>, IGet
{
    // @Validate(Validator="GreaterThan(0)")
    public id?: number;

    public constructor(init?: Partial<GetReview>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'GetReview'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new GetReviewResponse(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class CreateReview implements IReturn<IdResponse>, ICreateDb<Review>
{
    // @Validate(Validator="GreaterThan(0)")
    public courseId?: number;

    public rating?: number;
    // @Validate(Validator="NotEmpty")
    public reviewText?: string;

    public constructor(init?: Partial<CreateReview>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateReview'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class UpdateReview implements IReturn<IdResponse>, IPatchDb<Review>
{
    // @Validate(Validator="GreaterThan(0)")
    public id?: number;

    public rating?: number;
    public reviewText?: string;

    public constructor(init?: Partial<UpdateReview>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'UpdateReview'; }
    public getMethod() { return 'PATCH'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class DeleteReview implements IReturn<IdResponse>, IDeleteDb<Review>
{
    // @Validate(Validator="GreaterThan(0)")
    public id?: number;

    public constructor(init?: Partial<DeleteReview>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'DeleteReview'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() { return new IdResponse(); }
}

export class QueryLessonQuestions extends QueryDb<LessonQuestion> implements IReturn<QueryResponse<LessonQuestion>>
{
    public lessonId?: number;

    public constructor(init?: Partial<QueryLessonQuestions>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryLessonQuestions'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<LessonQuestion>(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class CreateLessonQuestion implements IReturn<IdResponse>, ICreateDb<LessonQuestion>
{
    // @Validate(Validator="GreaterThan(0)")
    public lessonId?: number;

    // @Validate(Validator="NotEmpty")
    public questionText?: string;

    public constructor(init?: Partial<CreateLessonQuestion>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateLessonQuestion'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class AnswerLessonQuestion implements IReturn<IdResponse>, ICreateDb<LessonAnswer>
{
    // @Validate(Validator="GreaterThan(0)")
    public questionId?: number;

    // @Validate(Validator="NotEmpty")
    public answerText?: string;

    public constructor(init?: Partial<AnswerLessonQuestion>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'AnswerLessonQuestion'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class MarkAnswerAsCorrect implements IReturn<IdResponse>
{
    // @Validate(Validator="GreaterThan(0)")
    public answerId?: number;

    public constructor(init?: Partial<MarkAnswerAsCorrect>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'MarkAnswerAsCorrect'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

// @Route("/todos", "GET")
export class QueryTodos extends QueryData<Todo> implements IReturn<QueryResponse<Todo>>
{
    public id?: number;
    public ids?: number[];
    public textContains?: string;

    public constructor(init?: Partial<QueryTodos>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryTodos'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<Todo>(); }
}

// @Route("/todos", "POST")
export class CreateTodo implements IReturn<Todo>, IPost
{
    // @Validate(Validator="NotEmpty")
    public text?: string;

    public constructor(init?: Partial<CreateTodo>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateTodo'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new Todo(); }
}

// @Route("/todos/{Id}", "PUT")
export class UpdateTodo implements IReturn<Todo>, IPut
{
    public id?: number;
    // @Validate(Validator="NotEmpty")
    public text?: string;

    public isFinished?: boolean;

    public constructor(init?: Partial<UpdateTodo>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'UpdateTodo'; }
    public getMethod() { return 'PUT'; }
    public createResponse() { return new Todo(); }
}

// @Route("/todos/{Id}", "DELETE")
export class DeleteTodo implements IReturnVoid, IDelete
{
    public id?: number;

    public constructor(init?: Partial<DeleteTodo>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'DeleteTodo'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() {}
}

// @Route("/todos", "DELETE")
export class DeleteTodos implements IReturnVoid, IDelete
{
    public ids?: number[] = [];

    public constructor(init?: Partial<DeleteTodos>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'DeleteTodos'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() {}
}

export class QueryWishlistItems extends QueryDb<WishlistItem> implements IReturn<QueryResponse<WishlistItem>>
{
    public userId?: string;
    public courseId?: number;

    public constructor(init?: Partial<QueryWishlistItems>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryWishlistItems'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<WishlistItem>(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class AddWishlistItem implements IReturn<IdResponse>, ICreateDb<WishlistItem>
{
    // @Validate(Validator="GreaterThan(0)")
    public courseId?: number;

    // @Validate(Validator="NotEmpty")
    public userId?: string;

    public constructor(init?: Partial<AddWishlistItem>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'AddWishlistItem'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class RemoveWishlistItem implements IReturnVoid, IDeleteDb<WishlistItem>
{
    public id?: number;
    public courseId?: number;
    // @Validate(Validator="NotEmpty")
    public userId?: string;

    public constructor(init?: Partial<RemoveWishlistItem>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'RemoveWishlistItem'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() {}
}

/** @description Chat Completions API (OpenAI-Compatible) */
// @Route("/v1/chat/completions", "POST")
// @DataContract
export class ChatCompletion implements IReturn<ChatResponse>, IPost
{
    /** @description The messages to generate chat completions for. */
    // @DataMember(Name="messages")
    public messages?: AiMessage[] = [];

    /** @description ID of the model to use. See the model endpoint compatibility table for details on which models work with the Chat API */
    // @DataMember(Name="model")
    public model?: string;

    /** @description Parameters for audio output. Required when audio output is requested with modalities: [audio] */
    // @DataMember(Name="audio")
    public audio?: AiChatAudio;

    /** @description Modify the likelihood of specified tokens appearing in the completion. */
    // @DataMember(Name="logit_bias")
    public logit_bias?: { [index:number]: number; };

    /** @description Set of 16 key-value pairs that can be attached to an object. This can be useful for storing additional information about the object in a structured format. */
    // @DataMember(Name="metadata")
    public metadata?: { [index:string]: string; };

    /** @description Constrains effort on reasoning for reasoning models. Currently supported values are minimal, low, medium, and high (none, default). Reducing reasoning effort can result in faster responses and fewer tokens used on reasoning in a response. */
    // @DataMember(Name="reasoning_effort")
    public reasoning_effort?: string;

    /** @description An object specifying the format that the model must output. Compatible with GPT-4 Turbo and all GPT-3.5 Turbo models newer than `gpt-3.5-turbo-1106`. Setting Type to ResponseFormat.JsonObject enables JSON mode, which guarantees the message the model generates is valid JSON. */
    // @DataMember(Name="response_format")
    public response_format?: AiResponseFormat;

    /** @description Specifies the processing type used for serving the request. */
    // @DataMember(Name="service_tier")
    public service_tier?: string;

    /** @description A stable identifier used to help detect users of your application that may be violating OpenAI's usage policies. The IDs should be a string that uniquely identifies each user. */
    // @DataMember(Name="safety_identifier")
    public safety_identifier?: string;

    /** @description Up to 4 sequences where the API will stop generating further tokens. */
    // @DataMember(Name="stop")
    public stop?: string[];

    /** @description Output types that you would like the model to generate. Most models are capable of generating text, which is the default: */
    // @DataMember(Name="modalities")
    public modalities?: string[];

    /** @description Used by OpenAI to cache responses for similar requests to optimize your cache hit rates. */
    // @DataMember(Name="prompt_cache_key")
    public prompt_cache_key?: string;

    /** @description A list of tools the model may call. Currently, only functions are supported as a tool. Use this to provide a list of functions the model may generate JSON inputs for. A max of 128 functions are supported. */
    // @DataMember(Name="tools")
    public tools?: Tool[];

    /** @description Constrains the verbosity of the model's response. Lower values will result in more concise responses, while higher values will result in more verbose responses. Currently supported values are low, medium, and high. */
    // @DataMember(Name="verbosity")
    public verbosity?: string;

    /** @description What sampling temperature to use, between 0 and 2. Higher values like 0.8 will make the output more random, while lower values like 0.2 will make it more focused and deterministic. */
    // @DataMember(Name="temperature")
    public temperature?: number;

    /** @description An upper bound for the number of tokens that can be generated for a completion, including visible output tokens and reasoning tokens. */
    // @DataMember(Name="max_completion_tokens")
    public max_completion_tokens?: number;

    /** @description An integer between 0 and 20 specifying the number of most likely tokens to return at each token position, each with an associated log probability. logprobs must be set to true if this parameter is used. */
    // @DataMember(Name="top_logprobs")
    public top_logprobs?: number;

    /** @description An alternative to sampling with temperature, called nucleus sampling, where the model considers the results of the tokens with top_p probability mass. So 0.1 means only the tokens comprising the top 10% probability mass are considered. */
    // @DataMember(Name="top_p")
    public top_p?: number;

    /** @description Number between `-2.0` and `2.0`. Positive values penalize new tokens based on their existing frequency in the text so far, decreasing the model's likelihood to repeat the same line verbatim. */
    // @DataMember(Name="frequency_penalty")
    public frequency_penalty?: number;

    /** @description Number between -2.0 and 2.0. Positive values penalize new tokens based on whether they appear in the text so far, increasing the model's likelihood to talk about new topics. */
    // @DataMember(Name="presence_penalty")
    public presence_penalty?: number;

    /** @description This feature is in Beta. If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed, and you should refer to the system_fingerprint response parameter to monitor changes in the backend. */
    // @DataMember(Name="seed")
    public seed?: number;

    /** @description How many chat completion choices to generate for each input message. Note that you will be charged based on the number of generated tokens across all of the choices. Keep `n` as `1` to minimize costs. */
    // @DataMember(Name="n")
    public n?: number;

    /** @description Whether or not to store the output of this chat completion request for use in our model distillation or evals products. */
    // @DataMember(Name="store")
    public store?: boolean;

    /** @description Whether to return log probabilities of the output tokens or not. If true, returns the log probabilities of each output token returned in the content of message. */
    // @DataMember(Name="logprobs")
    public logprobs?: boolean;

    /** @description Whether to enable parallel function calling during tool use. */
    // @DataMember(Name="parallel_tool_calls")
    public parallel_tool_calls?: boolean;

    /** @description Whether to enable thinking mode for some Qwen models and providers. */
    // @DataMember(Name="enable_thinking")
    public enable_thinking?: boolean;

    /** @description If set, partial message deltas will be sent, like in ChatGPT. Tokens will be sent as data-only server-sent events as they become available, with the stream terminated by a `data: [DONE]` message. */
    // @DataMember(Name="stream")
    public stream?: boolean;

    public constructor(init?: Partial<ChatCompletion>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'ChatCompletion'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new ChatResponse(); }
}

/** @description Sign In */
// @Route("/auth", "GET,POST")
// @Route("/auth/{provider}", "POST")
// @Api(Description="Sign In")
// @DataContract
export class Authenticate implements IReturn<AuthenticateResponse>, IPost
{
    /** @description AuthProvider, e.g. credentials */
    // @DataMember(Order=1)
    public provider?: string;

    // @DataMember(Order=2)
    public userName?: string;

    // @DataMember(Order=3)
    public password?: string;

    // @DataMember(Order=4)
    public rememberMe?: boolean;

    // @DataMember(Order=5)
    public accessToken?: string;

    // @DataMember(Order=6)
    public accessTokenSecret?: string;

    // @DataMember(Order=7)
    public returnUrl?: string;

    // @DataMember(Order=8)
    public errorView?: string;

    // @DataMember(Order=9)
    public meta?: { [index:string]: string; };

    public constructor(init?: Partial<Authenticate>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'Authenticate'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new AuthenticateResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Employee`)")
export class QueryBookings extends QueryDb<Booking> implements IReturn<QueryResponse<Booking>>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<QueryBookings>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryBookings'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<Booking>(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class QueryOrders extends QueryDb<Order> implements IReturn<QueryResponse<Order>>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<QueryOrders>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryOrders'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<Order>(); }
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class QueryCourseSections extends QueryDb<CourseSection> implements IReturn<QueryResponse<CourseSection>>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<QueryCourseSections>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryCourseSections'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<CourseSection>(); }
}

export class QueryLessonAnswers extends QueryDb<LessonAnswer> implements IReturn<QueryResponse<LessonAnswer>>
{
    public questionId?: number;

    public constructor(init?: Partial<QueryLessonAnswers>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryLessonAnswers'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<LessonAnswer>(); }
}

// @ValidateRequest(Validator="HasRole(`Admin`)")
export class QueryUsers extends QueryDb<User> implements IReturn<QueryResponse<User>>
{
    public id?: string;
    public userName?: string;
    public role?: string;

    public constructor(init?: Partial<QueryUsers>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryUsers'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<User>(); }
}

export class QueryInstructors extends QueryDb<User> implements IReturn<QueryResponse<User>>
{
    public role?: string;

    public constructor(init?: Partial<QueryInstructors>) { super(init); (Object as any).assign(this, init); }
    public getTypeName() { return 'QueryInstructors'; }
    public getMethod() { return 'GET'; }
    public createResponse() { return new QueryResponse<User>(); }
}

// @ValidateRequest(Validator="HasRole(`Employee`)")
export class CreateBooking implements IReturn<IdResponse>, ICreateDb<Booking>
{
    // @Validate(Validator="NotEmpty")
    public name?: string;

    public roomType?: RoomType;
    // @Validate(Validator="GreaterThan(0)")
    public roomNumber?: number;

    public bookingStartDate?: string;
    public bookingEndDate?: string;
    // @Validate(Validator="GreaterThan(0)")
    public cost?: number;

    public notes?: string;
    public cancelled?: boolean;

    public constructor(init?: Partial<CreateBooking>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateBooking'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Employee`)")
export class UpdateBooking implements IReturn<IdResponse>, IPatchDb<Booking>
{
    public id?: number;
    public name?: string;
    public roomType?: RoomType;
    // @Validate(Validator="GreaterThan(0)")
    public roomNumber?: number;

    public bookingStartDate?: string;
    public bookingEndDate?: string;
    // @Validate(Validator="GreaterThan(0)")
    public cost?: number;

    public notes?: string;
    public cancelled?: boolean;

    public constructor(init?: Partial<UpdateBooking>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'UpdateBooking'; }
    public getMethod() { return 'PATCH'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Manager`)")
// @ValidateRequest(Validator="HasRole(`Employee`)")
export class DeleteBooking implements IReturnVoid, IDeleteDb<Booking>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<DeleteBooking>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'DeleteBooking'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() {}
}

// @ValidateRequest(Validator="IsAuthenticated")
export class CreateOrder implements IReturn<IdResponse>, ICreateDb<Order>
{
    // @Validate(Validator="NotEmpty")
    public studentId?: string;

    // @Validate(Validator="GreaterThan(0)")
    public total?: number;

    // @Validate(Validator="NotEmpty")
    public currency?: string;

    // @Validate(Validator="NotEmpty")
    public paymentProvider?: string;

    public status?: OrderStatus;
    public providerTransactionId?: string;

    public constructor(init?: Partial<CreateOrder>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateOrder'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="IsAuthenticated")
export class UpdateOrder implements IReturn<IdResponse>, IPatchDb<Order>
{
    public id?: number;
    public studentId?: string;
    // @Validate(Validator="GreaterThan(0)")
    public total?: number;

    public currency?: string;
    public paymentProvider?: string;
    public status?: OrderStatus;
    public providerTransactionId?: string;

    public constructor(init?: Partial<UpdateOrder>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'UpdateOrder'; }
    public getMethod() { return 'PATCH'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Admin`)")
// @ValidateRequest(Validator="IsAuthenticated")
export class DeleteOrder implements IReturnVoid, IDeleteDb<Order>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<DeleteOrder>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'DeleteOrder'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() {}
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class CreateCourseSection implements IReturn<IdResponse>, ICreateDb<CourseSection>
{
    public courseId?: number;
    // @Validate(Validator="NotEmpty")
    public title?: string;

    public summary?: string;
    // @Validate(Validator="GreaterThanOrEqual(0)")
    public sortOrder?: number;

    public constructor(init?: Partial<CreateCourseSection>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'CreateCourseSection'; }
    public getMethod() { return 'POST'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class UpdateCourseSection implements IReturn<IdResponse>, IPatchDb<CourseSection>
{
    public id?: number;
    public courseId?: number;
    public title?: string;
    public summary?: string;
    // @Validate(Validator="GreaterThanOrEqual(0)")
    public sortOrder?: number;

    public constructor(init?: Partial<UpdateCourseSection>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'UpdateCourseSection'; }
    public getMethod() { return 'PATCH'; }
    public createResponse() { return new IdResponse(); }
}

// @ValidateRequest(Validator="HasRole(`Instructor`)")
// @ValidateRequest(Validator="HasRole(`Instructor`)")
export class DeleteCourseSection implements IReturnVoid, IDeleteDb<CourseSection>
{
    public id?: number;
    public ids?: number[];

    public constructor(init?: Partial<DeleteCourseSection>) { (Object as any).assign(this, init); }
    public getTypeName() { return 'DeleteCourseSection'; }
    public getMethod() { return 'DELETE'; }
    public createResponse() {}
}

