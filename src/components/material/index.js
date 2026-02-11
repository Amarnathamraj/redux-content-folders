import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement,
    RadialLinearScale
} from "chart.js";
import { Bar, Doughnut, Line, Pie, PolarArea, Radar } from "react-chartjs-2";
import { Box } from '@mui/material'
ChartJS.register(CategoryScale,LinearScale,BarElement,Tooltip,Legend,ArcElement,PointElement,LineElement,RadialLinearScale)


export const Material=()=>{


    const mockData=[
        {stageName:'In Submission',totalCost:2000},
        {stageName:'In Review',totalCost:1000},
        { stageName: "In Process", totalCost: 150000 },
        { stageName: "In Sanction", totalCost: 70000 },
        { stageName: "In Disbursement", totalCost: 110000 },
    ]

    const stages=[
        'In Submission',
        'In Review',
        'In Process',
        'In Sanction',
        'In Disbursement'
    ]
    const stageColors={
        'In Submission':'red',
        'In Review':'rgba(18, 210, 143, 0.2)',
        'In Process':'rgba(233, 57, 233, 0.27)',
        'In Sanction':'orange',
        'In Disbursement':'pink'
    }

    const costMap = {}
    mockData.forEach((item)=>{
       costMap[item.stageName]=item.totalCost
    })
    console.log(costMap)

    const labels=stages
    const costs=stages.map((stage)=>costMap[stage])
    console.log(costs)

    //creating data object
    const data={
        labels:labels,
        datasets:[{
            label:'Total cost',
            data:costs,
            backgroundColor:labels.map((stage)=>stageColors[stage]),
            barThickness:10
            
        }]
    }
    const options={
        indexAxis:'y',
        responsive:true,
        maintainAspectRatio:false,
        scales:{
            x:{
    //    beginAtZero:true,
                suggestedMax: Math.max(...costs) * 1.1,
       ticks:{
        callback:(value)=>{
            console.log('tick value',value)
            return `${value}`
        }
       }
            },
            y:{
          grid:{display:false}
            }
        }
    }
    console.log(data.datasets[0].backgroundColor)
    return <>
    <p>material ui</p>
<Box sx={{display:'flex',width:'100%',flexWrap:'wrap',rowGap:'50px',columnGap:'50px'}}>
         <Box sx={{width:400,height:300}}>
                <Bar data={data} options={options} />
         </Box>
            
            <Box sx={{ width: 400, height: 300 }}>
                <Pie data={data} options={options} />
            </Box>

            <Box sx={{ width: 400, height: 300 }}>
                <Doughnut data={data}  options={options}/>
            </Box>

            <Box sx={{ width: 400, height: 300 }}>
                <Line data={data} options={options} />
            </Box>
            

            <Box sx={{ width: 400, height: 300 }}>
                <Radar data={data} options={options} />
            </Box>

            <Box sx={{ width: 400, height: 300 }}>
                <PolarArea data={data} options={options} />
            </Box>
</Box>
          

        
  
    </>
}