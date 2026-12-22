import type { ApiPrefixEnum } from "../../../../../specUtils/apiPrefix.enum.ts";
import type { EndpointModel } from "../../../../../specUtils/endpointModel.type.ts";
import type { ErrorResponseDto } from "../../../../../specUtils/error/errorResponseDto.type.ts";
import type { InternalErrorResponseDto } from "../../../../../specUtils/error/internalErrorResponseDto.type.ts";
import type { ValidationErrorResponseDto } from "../../../../../specUtils/error/validationErrorResponseDto.type.ts";
import type { HttpMethodEnum } from "../../../../../specUtils/httpMethod.enum.ts";
import type { HttpStatutCodeErrorEnum } from "../../../../../specUtils/httpStatutCodeError.enum.ts";
import type { HttpStatutCodeSuccessEnum } from "../../../../../specUtils/httpStatutCodeSuccess.enum.ts";
import type { QuestionDto } from "../../../dto/question/questionDto.type.ts";
import type { TunnelErrorCodeEnum } from "../../../error/tunnelErrorCode.enum.ts";
import type { CreateQuestionBodyDto } from "./createQuestionBodyDto.type.ts";
import type { CreateQuestionPathParamDto } from "./createQuestionPathParamDto.type.ts";

export interface CreateQuestion extends EndpointModel {
	request: {
		url: `${ApiPrefixEnum.TUNNEL}/themes/:themeId/questions`;
		method: HttpMethodEnum.POST;
		protected: true;
		pathParams: CreateQuestionPathParamDto;
		body: CreateQuestionBodyDto;
	};
	response: {
		status: HttpStatutCodeSuccessEnum.CREATED;
		data: QuestionDto;
	};
	error: {
		[HttpStatutCodeErrorEnum.SERVER_ERROR]: InternalErrorResponseDto;
		[HttpStatutCodeErrorEnum.BAD_REQUEST]: ValidationErrorResponseDto;
		[HttpStatutCodeErrorEnum.NOT_FOUND]: ErrorResponseDto<TunnelErrorCodeEnum.THEME_NOT_FOUND>;
	};
}
