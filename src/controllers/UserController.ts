import UserService from "../services/UserService";
import type { Request, Response } from "express";

export class UserController {
  constructor(private userService: UserService) {}

  async findById(req: Request, res: Response) {
    const id = String(req.params.id);

    const user = await this.userService.findById(id);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    return res.status(200).json({ success: true, data: user });
  }

  async findByAccountNumber(req: Request, res: Response) {
    const accountNumber = String(req.params.accountNumber);

    const user = await this.userService.findByAccountNumber(accountNumber);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    return res.status(200).json({ success: true, data: user });
  }

  async findByIdentityNumber(req: Request, res: Response) {
    const identityNumber = String(req.params.identityNumber);

    const user = await this.userService.findByIdentityNumber(identityNumber);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    return res.status(200).json({ success: true, data: user });
  }

  async create(req: Request, res: Response) {
    const { accountNumber, identityNumber, emailAddress, userName } = req.body;

    const user = await this.userService.create({
      accountNumber,
      identityNumber,
      emailAddress,
      userName,
    });

    return res.status(201).json({ success: true, data: user });
  }

  async update(req: Request, res: Response) {
    const id = String(req.params.id);
    const { accountNumber, identityNumber, emailAddress, userName } = req.body;

    const user = await this.userService.update(id, {
      accountNumber,
      identityNumber,
      emailAddress,
      userName,
    });

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    return res.status(200).json({ success: true, data: user });
  }

  async delete(req: Request, res: Response) {
    const id = String(req.params.id);

    const user = await this.userService.delete(id);

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    return res.status(200).json({ success: true, data: user });
  }
}
