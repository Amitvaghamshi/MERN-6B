db.students.aggregate([
    {
        $group: {
            _id: "$div",
            totalage: { $sum: "$age" }
        }
    }
])