/**
 * @swagger
 * tags:
 *   name: Payments
 *   description: Operations related to balance and payments
 */

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     PaymentRechargeRequest:
 *       type: object
 *       required:
 *         - amount
 *         - currency
 *       properties:
 *         amount:
 *           type: integer
 *           description: Recharge amount expressed in cents
 *           example: 10000
 *         currency:
 *           type: string
 *           description: Currency used for recharge
 *           example: MXN
 *
 *     PaymentCreateResponse:
 *       type: object
 *       properties:
 *         paymentId:
 *           type: integer
 *           description: Internal payment ID
 *           example: 1
 *         checkoutUrl:
 *           type: string
 *           description: Stripe Checkout URL
 *           example: https://checkout.stripe.com/c/pay/cs_test_...
 *
 *     PaymentResponse:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: Payment ID provided by the provider
 *           example: pi_3N123456789
 *         status:
 *           type: string
 *           description: Payment status
 *           enum:
 *             - pending
 *             - processing
 *             - paid
 *             - failed
 *             - cancelled
 *             - refunded
 *           example: paid
 *         status_detail:
 *           type: string
 *           description: Detail of payment status
 *           example: Payment completed successfully
 *         transaction_amount:
 *           type: string
 *           description: Transaction amount
 *           example: "100.00"
 *         date_created:
 *           type: string
 *           format: date-time
 *           description: Payment creation date
 *           example: "2026-10-04T18:30:00.000Z"
 *         authorization_code:
 *           type: string
 *           nullable: true
 *           description: Payment authorization code
 *           example: pi_3N123456789
 *         reference:
 *           type: string
 *           description: Payment reference
 *           example: REF-123456
 *         payer_id:
 *           type: integer
 *           description: Payer identifier
 *           example: 1
 *         payer_email:
 *           type: string
 *           format: email
 *           description: Payer's email
 *           example: usuario@example.com
 *
 *     PaymentError:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: Not authenticated
 */

/**
 * @swagger
 * /payment/balance:
 *   get:
 *     summary: Get available balance
 *     description: Gets the available balance of the authenticated user.
 *     tags:
 *       - Payments
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Balance obtained correctly
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 Balance:
 *                   type: number
 *                   description: User's available balance
 *                   example: 100.50
 *
 *       401:
 *         description: Unauthenticated user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaymentError'
 */

/**
 * @swagger
 * /payment/recharge:
 *   post:
 *     summary: Create a recharge
 *     description: Create a payment and generate a Stripe Checkout session.
 *     tags:
 *       - Payments
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PaymentRechargeRequest'
 *     responses:
 *       201:
 *         description: Recharge created correctly
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaymentCreateResponse'
 *
 *       400:
 *         description: Invalid recharge data
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaymentError'
 *
 *       401:
 *         description: Unauthenticated user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaymentError'
 */

/**
 * @swagger
 * /payment/status/{id}:
 *   get:
 *     summary: Check a user's payment status
 *     description: Obtains the payment information and status associated with the authenticated user.
 *     tags:
 *       - Payments
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: User ID
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Payment status obtained correctly
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaymentResponse'
 *
 *       401:
 *         description: Unauthenticated user
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaymentError'
 *
 *       404:
 *         description: Payment not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaymentError'
 */

