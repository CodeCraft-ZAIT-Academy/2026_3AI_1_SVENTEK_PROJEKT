
library(plumber)
library(httr)
library(jsonlite)

<<<<<<< HEAD
#* @filter cors
=======
>>>>>>> 42d9fbd49c0487f8218010cc42d036e96c1772e9
cors <- function(req, res) {
  
  res$setHeader(
    "Access-Control-Allow-Origin",
    "http://localhost:4200"
  )
  
  res$setHeader(
    "Access-Control-Allow-Methods",
    "GET, OPTIONS"
  )
  
  res$setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type"
  )
  
  if (req$REQUEST_METHOD == "OPTIONS") {
    res$status <- 200
    return("")
  }
  
  plumber::forward()
}

<<<<<<< HEAD
#* Analytika úloh
#* @get /analytics
=======
>>>>>>> 42d9fbd49c0487f8218010cc42d036e96c1772e9
function() {
  
  response <- GET("http://localhost:3000/tasks")
  
  if (status_code(response) != 200) {
    return(list(error = "Nepodarilo sa načítať úlohy z databázy."))
  }
  
  tasks <- fromJSON(
    content(response, as = "text", encoding = "UTF-8"),
    simplifyVector = FALSE
  )
  
  statuses <- c("Čaká", "Prebieha", "Hotová")
  
  counts <- sapply(statuses, function(status) {
    sum(vapply(tasks, function(task) {
      identical(task$status, status)
    }, logical(1)))
  })
  
  total <- length(tasks)
  
  percentages <- if (total > 0) {
    round(counts / total * 100, 1)
  } else {
    c(0, 0, 0)
  }
  
  list(
    totalTasks = unbox(total),
    completedTasks = unbox(counts[3]),
    completionRate = unbox(if (total > 0) {
      round(counts[3] / total * 100, 1)
    } else {
      0
    }),
    distribution = list(
      list(
        status = "Čaká",
        count = unbox(counts[1]),
        percentage = unbox(percentages[1])
      ),
      list(
        status = "Prebieha",
        count = unbox(counts[2]),
        percentage = unbox(percentages[2])
      ),
      list(
        status = "Hotová",
        count = unbox(counts[3]),
        percentage = unbox(percentages[3])
      )
    )
  )
}
