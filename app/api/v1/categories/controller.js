const { StatusCodes } = require('http-status-codes')
const Categories = require('./model');
const { getAllCategories, createCategories, getOneCategories , updateCategories , deleteCategories } = require('../../../services/mongoose/categories')


const create = async (req , res, next) => {
    try {
    const result = await createCategories(req)
    res.status(StatusCodes.CREATED).json({
        data: result,
    })
    } catch (err) {
        next(err)
    }
}

const index = async (req , res , next) => {
    try {
        const result = await getAllCategories(req)
        res.status(StatusCodes.OK).json({
            data: result,
        })
    } catch(err) {
        next(err)
    }
}

const find = async (req, res , next) => {
  try {
    const result = await getOneCategories(req);

    res.status(StatusCodes.OK).json({
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

const update = async (req , res , next) => {
    try {
        
    //     // mencari categories di MongoDB berdasarkan field _id
    // const checkingCategories = await Categories.findOne({ _id: id });
 
    // // bila checkingCategories tidak mendapatkan data categories maka akan mereturn response `message: 'Id categories tidak ditemukan'`
    // if (!checkingCategories) {
    //   return res.status(404).json({ message: 'Id categories tidak ditemukan' });
    // }

    // checkingCategories.name = name
    // await checkingCategories.save()

        const result = await updateCategories(req);

        res.status(StatusCodes.OK).json({
            data: result,
        })
    } catch(err) {
        next(err)
    }
}

const destroy = async (req , res , next) => {
    try {
        
        const result = await deleteCategories(req)
        res.status(200).json({
            data: result,
        });
        
    } catch (err) {
        next(err)
    };

}

module.exports = {
    find,
    create,
    index,
    update,
    destroy,
};