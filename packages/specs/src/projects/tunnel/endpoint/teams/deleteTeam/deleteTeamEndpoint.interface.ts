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
import type { DeleteTeamPathParamDto } from "./deleteTeamPathParamDto.type.ts";

export interface DeleteTeam extends EndpointModel {
	request: {
		url: `${ApiPrefixEnum.TUNNEL}/teams/:id`;
		method: HttpMethodEnum.DELETE;
		protected: true;
		pathParams: DeleteTeamPathParamDto;
	};
	response: {
		status: HttpStatutCodeSuccessEnum.SUCCESS;
		data: HostGameDto;
	};
	error: {
		[HttpStatutCodeErrorEnum.SERVER_ERROR]: InternalErrorResponseDto;
		[HttpStatutCodeErrorEnum.BAD_REQUEST]: ValidationErrorResponseDto;
		[HttpStatutCodeErrorEnum.NOT_FOUND]: ErrorResponseDto<TunnelErrorCodeEnum.TEAM_NOT_FOUND>;
		[HttpStatutCodeErrorEnum.CONFLICT_WITH_SERVER]: ErrorResponseDto<TunnelErrorCodeEnum.GAME_NOT_DRAFT>;
	};
}
