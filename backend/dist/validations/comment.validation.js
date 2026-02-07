import Joi from 'joi';
export const createCommentSchema = Joi.object({
    authorName: Joi.string().min(1).max(100).required(),
    message: Joi.string().min(1).max(500).required()
});
