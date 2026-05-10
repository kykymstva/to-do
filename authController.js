import User from './models/User.js';
import Role from './models/Role.js';
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {validationResult} from "express-validator";
import { secret } from "./config.js";

const generateAccessToken = (id, roles) => {
    const payload = {
        id,
        roles
    };
    return jwt.sign(payload, secret, { expiresIn: '24h' });
};


class authController {
    async registration(req,res){
        try{
            const errors = validationResult(req);
            if (!errors.isEmpty()){
                return res.status(400).json({message: 'Registration error', errors})
            }
            const {username, password} = req.body;
            const candidate = await User.findOne({username})
            if(candidate){
                return res.status(400).json({message: 'User with this name already exists'})
            }
            const hashPassword = bcrypt.hashSync(password, 7);
            let userRole = await Role.findOne({value: 'USER'});
            if (!userRole) {
                userRole = await Role.create({value: 'USER'});
            }
            const user = new User({username, password: hashPassword, roles: [userRole.value]});
            await user.save();
            return res.status(201).json({message: 'User was registered'});
        } catch(e){
            console.log(e);
            res.status(400).json({message: 'Registration error'})
        }
    }

    async login(req,res){
        try{
            const {username, password} = req.body;
            const user = await User.findOne({username})
            if(!user){
                return res.status(400).json({message: `User ${username} not found`})
            }
            const validPassword = bcrypt.compareSync(password, user.password);
            if(!validPassword){
                return res.status(400).json({message: `Invalid password`})
            }

        
            const token = generateAccessToken(user._id, user.roles);
            return res.json({token})
        } catch(e){
            console.log(e);
            res.status(400).json({message: 'Login error'})
        }
    }

    async getUsers(req,res){
        try{
            const users = await User.find();
            res.json(users)
        } catch(e){
        }
    }

    async getTasks(req, res) {
  try {
    const user = await User.findById(req.user.id);
    return res.json(user.tasks || []);
  } catch (e) {
    return res.status(500).json({ message: 'Error loading tasks' });
  }
}

async addTask(req, res) {
  try {
    const { text } = req.body;
    const user = await User.findById(req.user.id);
    user.tasks.push({ text });
    await user.save();
    return res.json(user.tasks);
  } catch (e) {
    return res.status(500).json({ message: 'Error adding task' });
  }
}

async deleteTask(req, res) {
  try {
    const { taskId } = req.params;
    const user = await User.findById(req.user.id);
    user.tasks = user.tasks.filter(task => task._id.toString() !== taskId);
    await user.save();
    return res.json(user.tasks);
  } catch (e) {
    return res.status(500).json({ message: 'Error deleting task' });
  }
}
}

export default new authController()