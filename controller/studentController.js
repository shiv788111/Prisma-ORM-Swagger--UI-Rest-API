import { json } from "express";
import prisma from "../config/db.js";


export const createUser = async (req, res) => {
  try {
    const { fullname, email_id, password, location } = req.body;

    // Validation
    if (!fullname || !email_id || !password || !location) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newUser = await prisma.student.create({
      data: {
        fullname,
        email_id,
        password,
        location
      }
    });

    return res.status(200).json({
      message: "Created successfully",
      success: true,
      newUser
    });

  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error
    });
  }
};





// show  data


export const fetchData=async(req,res)=>{

   const users  =await prisma.student.findMany({

    
        
    })
    return res.status(200).json({
        message:"FetchData ..",
        success:true,
        users
    })
}



// sigle data get


export const singleDataGet=async(req,res)=>{
    const userId=req.params.user_id

    const user=await prisma.student.findUnique({
        where:{
            user_id:Number(userId)
            
        }
    })
    if(!user){
        return res.status(404).json({
            message:"not found",

        })
    }

    return res.status(200).json({
        message:"fetch data",
        user
    })
}


// update data


export const updateData = async (req, res) => {
    const { fullname, email_id, password, location } = req.body;
    const userId = req.params.user_id;

    try {
        const updateUser = await prisma.student.update({
            where: {
                user_id: Number(userId)
            },
            data: {
                fullname,
                email_id,
                password,
                location
            }
        });

        return res.status(200).json({
            message: "data updated successfully",
            updateUser
        });

    } catch (error) {
        return res.status(500).json({
            message: "Update failed",
            error: error.message
        });
    }
};



//delete data

export const deleteData=async(req,res)=>{
    const userId=req.params.user_id

    await prisma.student.delete({
        where:{
            user_id:Number(userId)
        }
    })

    return res.status(200).json({
        message:"delete successfully",
        success:true
    })
}