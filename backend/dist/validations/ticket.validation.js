import Joi from 'joi';
export const createTicketSchema = Joi.object({
    title: Joi.string().min(5).max(80).required(),
    description: Joi.string().min(20).max(2000).required(),
    priority: Joi.string().valid('LOW', 'MEDIUM', 'HIGH').required()
});
export const updateTicketSchema = Joi.object({
    title: Joi.string().min(5).max(80),
    description: Joi.string().min(20).max(2000),
    priority: Joi.string().valid('LOW', 'MEDIUM', 'HIGH'),
    status: Joi.string().valid('OPEN', 'IN_PROGRESS', 'RESOLVED')
}).min(1);
