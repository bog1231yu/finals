"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationSchema = exports.Application = exports.ApplicationStatus = void 0;
require("reflect-metadata");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
var ApplicationStatus;
(function (ApplicationStatus) {
    ApplicationStatus["SUBMITTED"] = "submitted";
    ApplicationStatus["REVIEWED"] = "reviewed";
    ApplicationStatus["REJECTED"] = "rejected";
    ApplicationStatus["ACCEPTED"] = "accepted";
    ApplicationStatus["WITHDRAWN"] = "withdrawn";
})(ApplicationStatus || (exports.ApplicationStatus = ApplicationStatus = {}));
let Application = class Application {
};
exports.Application = Application;
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'User', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Application.prototype, "user", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Job', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Application.prototype, "job", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Types.ObjectId, ref: 'Company', required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Application.prototype, "company", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Application.prototype, "cvPath", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], Application.prototype, "coverLetter", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: ApplicationStatus, default: ApplicationStatus.SUBMITTED }),
    __metadata("design:type", String)
], Application.prototype, "status", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date }),
    __metadata("design:type", Date)
], Application.prototype, "submittedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, nullable: true }),
    __metadata("design:type", Date)
], Application.prototype, "reviewedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, nullable: true }),
    __metadata("design:type", String)
], Application.prototype, "reviewNotes", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], Application.prototype, "isViewed", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, nullable: true }),
    __metadata("design:type", Date)
], Application.prototype, "viewedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, nullable: true }),
    __metadata("design:type", Date)
], Application.prototype, "rejectedAt", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, nullable: true }),
    __metadata("design:type", String)
], Application.prototype, "rejectionReason", void 0);
exports.Application = Application = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Application);
exports.ApplicationSchema = mongoose_1.SchemaFactory.createForClass(Application);
// Indexes for better query performance
exports.ApplicationSchema.index({ user: 1, job: 1 }, { unique: true });
exports.ApplicationSchema.index({ job: 1 });
exports.ApplicationSchema.index({ company: 1 });
exports.ApplicationSchema.index({ user: 1 });
exports.ApplicationSchema.index({ status: 1 });
exports.ApplicationSchema.index({ createdAt: -1 });
exports.ApplicationSchema.index({ isViewed: 1 });
//# sourceMappingURL=application.schema.js.map