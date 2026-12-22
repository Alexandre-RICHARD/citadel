import type { ApiPrefixEnum } from "../../../../../specUtils/apiPrefix.enum.ts";
import type { EndpointModel } from "../../../../../specUtils/endpointModel.type.ts";
import type { ErrorResponseDto } from "../../../../../specUtils/error/errorResponseDto.type.ts";
import type { InternalErrorResponseDto } from "../../../../../specUtils/error/internalErrorResponseDto.type.ts";
import type { ValidationErrorResponseDto } from "../../../../../specUtils/error/validationErrorResponseDto.type.ts";
import type { HttpMethodEnum } from "../../../../../specUtils/httpMethod.enum.ts";
import type { HttpStatutCodeErrorEnum } from "../../../../../specUtils/httpStatutCodeError.enum.ts";
import type { HttpStatutCodeSuccessEnum } from "../../../../../specUtils/httpStatutCodeSuccess.enum.ts";
import type { HostGameDto } from "../../../dto/host/hostGameDto.type.ts";
import type { TunnelErrorCodeEnum } from "../../../error/tunnelErrorCode.enum.ts";
import type { PlayActionBodyDto } from "./playActionBodyDto.type.ts";
import type { PlayActionPathParamDto } from "./playActionPathParamDto.type.ts";

export interface PlayAction extends EndpointModel {
	request: {
		url: `${ApiPrefixEnum.TUNNEL}/games/:id/actions`;
		method: HttpMethodEnum.POST;
		protected: true;
		pathParams: PlayActionPathParamDto;
		body: PlayActionBodyDto;
	};
	response: {
		status: HttpStatutCodeSuccessEnum.SUCCESS;
		data: HostGameDto;
	};
	error: {
		[HttpStatutCodeErrorEnum.SERVER_ERROR]: InternalErrorResponseDto;
		[HttpStatutCodeErrorEnum.BAD_REQUEST]: ValidationErrorResponseDto;
		[HttpStatutCodeErrorEnum.NOT_FOUND]: ErrorResponseDto<TunnelErrorCodeEnum.GAME_NOT_FOUND>;
		[HttpStatutCodeErrorEnum.CONFLICT_WITH_SERVER]: ErrorResponseDto<
			| TunnelErrorCodeEnum.STALE_GAME_STATE
			| TunnelErrorCodeEnum.ACTION_NOT_ALLOWED
		>;
	};
}
