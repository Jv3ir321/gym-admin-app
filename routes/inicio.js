const express = require('express')
const app = express()
const bcrypt = require('bcrypt')
const session = require('express-session')
const mysql = require('mysql')
const path = require('path')
const { error } = require('console')
const { ifError } = require('assert')
const router = express.Router()

router.get("/inicio", (req, res) => {
    res.render("inicio")
})


module.exports = router