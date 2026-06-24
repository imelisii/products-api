import { applyDecorators, UseGuards } from "@nestjs/common";
import { UseAdminKeyGuard } from "../guards/admin-key.guard";

export function AdminKey() {
    return applyDecorators(
        UseGuards(UseAdminKeyGuard)
    )
}