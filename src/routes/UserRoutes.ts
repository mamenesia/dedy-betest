import { Router } from "express";
import { auth } from "../middleware/auth";
import { UserController } from "../controllers/UserController";
import UserRepository from "../repositories/UserRepository";
import UserService from "../services/UserService";

const userRepo = new UserRepository();
const userService = new UserService(userRepo);
const controller = new UserController(userService);

const router = Router();

router.get("/account/:accountNumber", auth, (req, res) =>
  controller.findByAccountNumber(req, res),
);
router.get("/identity/:identityNumber", auth, (req, res) =>
  controller.findByIdentityNumber(req, res),
);
router.get("/:id", auth, (req, res) => controller.findById(req, res));
router.post("/", auth, (req, res) => controller.create(req, res));
router.put("/:id", auth, (req, res) => controller.update(req, res));
router.delete("/:id", auth, (req, res) => controller.delete(req, res));

export default router;
