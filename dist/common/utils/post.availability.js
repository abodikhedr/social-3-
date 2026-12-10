"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PostAvailability = void 0;
const availability_enum_js_1 = require("../enum/availability.enum.js");
const PostAvailability = (req) => {
    return [
        { availability: availability_enum_js_1.availabilityEnum.public },
        { availability: availability_enum_js_1.availabilityEnum.onlyMe, createdBy: req.user._id },
        { availability: availability_enum_js_1.availabilityEnum.friends, createdBy: { $in: [...(req.user.friends || []), req.user._id] } },
        { tags: { $in: [req.user._id] } }
    ];
};
exports.PostAvailability = PostAvailability;
//# sourceMappingURL=post.availability.js.map