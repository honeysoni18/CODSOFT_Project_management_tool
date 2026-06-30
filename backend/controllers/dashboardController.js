import Project from "../models/Project.js";
import Task from "../models/Task.js";

export const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    // Projects
    const totalProjects = await Project.countDocuments({
      $or: [
        { owner: userId },
        { members: userId }
      ]
    });

    const activeProjects = await Project.countDocuments({
      $or: [
        { owner: userId },
        { members: userId }
      ],
      status: "Active"
    });

    const completedProjects = await Project.countDocuments({
      $or: [
        { owner: userId },
        { members: userId }
      ],
      status: "Completed"
    });

    // Tasks
    const totalTasks = await Task.countDocuments({
      assignedTo: userId
    });

    const completedTasks = await Task.countDocuments({
      assignedTo: userId,
      status: "Completed"
    });

    const pendingTasks = await Task.countDocuments({
      assignedTo: userId,
      status: {
        $ne: "Completed"
      }
    });

    const overdueTasks = await Task.countDocuments({
      assignedTo: userId,
      dueDate: {
        $lt: new Date()
      },
      status: {
        $ne: "Completed"
      }
    });

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);

    tomorrow.setDate(today.getDate() + 1);

    const todayTasks = await Task.countDocuments({
      assignedTo: userId,
      dueDate: {
        $gte: today,
        $lt: tomorrow
      }
    });

    const upcomingTasks = await Task.find({
      assignedTo: userId,
      dueDate: {
        $gte: tomorrow
      }
    })
      .sort({
        dueDate: 1
      })
      .limit(5)
      .populate("project", "title");

    const recentTasks = await Task.find({
      assignedTo: userId
    })
      .sort({
        updatedAt: -1
      })
      .limit(5)
      .populate("project", "title");

    const completionRate =
      totalTasks === 0
        ? 0
        : Math.round((completedTasks / totalTasks) * 100);

    res.status(200).json({
      success: true,

      stats: {
        totalProjects,
        activeProjects,
        completedProjects,

        totalTasks,
        completedTasks,
        pendingTasks,
        overdueTasks,
        todayTasks,

        completionRate
      },

      upcomingTasks,

      recentTasks
    });

  } catch (error) {

    res.status(500).json({

      success: false,

      message: error.message

    });

  }
};