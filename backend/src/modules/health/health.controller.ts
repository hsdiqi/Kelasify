import { getHealth } from "./health.service";

export function healthController(): Response {
  return Response.json(getHealth());
}
