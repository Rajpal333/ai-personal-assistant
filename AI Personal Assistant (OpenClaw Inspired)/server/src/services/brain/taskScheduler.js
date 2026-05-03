const cron = require("node-cron")

const tasks = []

function scheduleTask(time, task) {

  const job = cron.schedule(time, async () => {

    await task()

  })

  tasks.push(job)

}

module.exports = {
  scheduleTask
}