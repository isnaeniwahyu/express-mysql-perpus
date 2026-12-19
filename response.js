// custom response
const response = (status_code, data, message, res) => {
  res.status(status_code).json({
    payLoad: {
      status_code: status_code,
      datas: data,
      message: message
    },
    pagination: {
      prev: "",
      next: "",
      max: ""
    }
  })
}

module.exports = response;