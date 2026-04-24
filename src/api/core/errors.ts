/** HTTP 层错误（网络、超时、非 2xx、非 JSON 等），与业务 `code !== 200` 区分 */
export class HttpError extends Error {
  readonly name = 'HttpError'
  readonly status: number
  readonly responseText?: string

  constructor(
    message: string,
    status: number,
    responseText?: string,
    options?: ErrorOptions,
  ) {
    super(message, options)
    this.status = status
    this.responseText = responseText
  }
}
