const Users = require('../../api/v1/users/model');
const Organizers = require('../../api/v1/organizers/model')
const { BadRequestError } = require('../../errors');


const createOrganizer = async(req) => {
    const { organizer, role , email , password , confirmPassword , name  } = req.body;

    if (password !== confirmPassword) {
        throw new BadRequestError('password tidak sesuai')
    }

    const result = await Organizers.create({ organizer });

    const users = await Users.create({
        email,
        name,
        password,
        organizer: result._id,
        role,
    });

  

    return users;
};

//untuk membuat admin
const createUser = async (req, res) => {
    const { name, password, role, confirmPassword, email } = req.body;

    if (password !== confirmPassword ) {
        throw new BadRequestError('Password tidak cocok');
    }

    const result = await Users.create({
        name,
        email,
        organizer: req.user.organizer,
        password,
        role,
    });
    console.log(result)
    return result;
}

module.exports = { createOrganizer, createUser };