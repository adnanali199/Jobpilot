// 1. Calculate monthly salary from yearly
function monthlySalary(yearly:number):number {
    return Math.round(yearly / 12);
  }
 let monthly =  monthlySalary(10200);
 console.log(monthly);

 // 2. Build a display label for a job
function jobLabel(title:string, company:string, remote:boolean):string {
    return title + " at " + company + (remote ? " (Remote)" : "");
  }

let title = jobLabel('Fullstack developer',"Scool education deprartment Punjab",true);
console.log(title)

// 3. Average of a list of salaries
function averageSalary(salaries:number[]):number {
    var sum = 0;
   // if(salaries.length==0) return 0;
    for (var i = 0; i < salaries.length; i++) {
      sum += salaries[i];
    }
    return sum / salaries.length;
  }

  let averageSalaryVal = averageSalary([]);
  console.log(averageSalaryVal)