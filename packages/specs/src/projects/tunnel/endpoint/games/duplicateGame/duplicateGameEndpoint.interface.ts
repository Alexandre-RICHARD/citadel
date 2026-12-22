import type { ApiPrefixEnum } from "../../../../../specUtils/apiPrefix.enum.ts";
import type { EndpointModel } from "../../../../../specUtils/endpointModel.type.ts";
import type { ErrorResponseDto } from "../../../../../specUtils/error/errorResponseDto.type.ts";
import type { InternalErrorResponseDto } from "../../../../../specUtils/error/internalErrorResponseDto.type.ts";
import type { ValidationErrorResponseDto } from "../../../../../specUtils/error/validationErrorResponseDto.type.ts";
import type { HttpMethodEnum } from "../../../../../specUtils/httpMethod.enum.ts";
import type { HttpStatutCodeErrorEnum } from "../../../../../specUtils/httpStatutCodeError.enum.ts";
import type { HttpStatutCodeSuccessEnum } from "../../../../../specUtils/httpStatutCodeSuccess.enum.ts";
import type { GameSummaryDto } from "../../../dto/game/gameSummaryDto.type.ts";
import type { TunnelErrorCodeEnum } from "../../../error/tunnelErrorCode.enum.ts";
import type { DuplicateGamePathParamDto } from "./duplicateGamePathParamDto.type.ts";

export interface DuplicateGame extends EndpointModel {
	request: {
		url: `${ApiPrefixEnum.TUNNEL}/games/:id/duplicate`;
		method: HttpMethodEnum.POST;
		protected: true;
		pathParams: DuplicateGamePathParamDto;
	};
	response: {
		status: HttpStatutCodeSuccessEnum.CREATED;
		data: GameSummaryDto;
	};
	error: {
		[HttpStatutCodeErrorEnum.SERVER_ERROR]: InternalErrorResponseDto;
		[HttpStatutCodeErrorEnum.BAD_REQUEST]: ValidationErrorResponseDto;
		[HttpStatutCodeErrorEnum.NOT_FOUND]: ErrorResponseDto<TunnelErrorCodeEnum.GAME_NOT_FOUND>;
	};
}
