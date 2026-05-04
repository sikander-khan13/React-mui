import './App.css'
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'
import {motion} from 'framer-motion'
import {AppBar,Toolbar, Typography, Button, Container, Grid, Card, CardContent, CardActions, Accordion, AccordionSummary, AccordionDetails, IconButton, CssBaseline, Box, createTheme, ThemeProvider, Avatar} from '@mui/material';

import { useMemo, useState } from 'react';
import Brightness7Icon from '@mui/icons-material/Brightness7'
import Brightness4Icon from '@mui/icons-material/Brightness4'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

function Navbar({mode,toggleMode}){
  return(
    <>
      <AppBar position='fixed' color='default' elevation={2} sx={{backgroundFilter:'blur(10px)', backgroundColor:'rgba(255,255,255,0.8)'}}>
        <Toolbar sx={{display:'flex', justifyContent:'space-between'}}>
          <Typography variant='h6' sx={{textDecoration:'none', color:'inherit', fontWeight:'bold'}} component={Link} to='/'>AI SaaS Pro</Typography>
          <Box sx={{display:'flex', gap:2, alignItems:'center'}}>
            <Button component={Link} to='/pricing'>Pricing</Button>
            <Button component={Link} to='faq'>FAQ</Button>
            <IconButton onClick={toggleMode}>
              {mode === "dark" ? <Brightness7Icon/> :<Brightness4Icon/>}
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
    </>
  )
}

function Hero(){
  return(
    <>
      <Box sx={{minHeight:"90vh", display:"flex", alignItems:"center", background:"linear-gradient(135deg, #6366f1, #9333ea)", color:"white", pt:12, position:'relative'}}>
        <Box component="img" src='Hero.png' sx={{position:"absolute", bottom:0, right:0, width:'40%', opacity:0.3}}/>
        <motion.div initial={{opacity:0, y:50}} animate={{opacity:1, y:0}} transition={{duration:0.8}}>
          <Typography variant='h3' fontWeight='bold' gutterBottom>Build Smarter with AI Automation</Typography>
          <Typography variant='h6' sx={{mb:4}}>Boost productivity and scale your startup with our AI-powered platform</Typography>

          <Button variant='contained' size='large' sx={{mr:2, borderRadius:"12px", px:4, py:1.5, fontWeight:'bold'}}>Get Started</Button>
          <Button variant='outlined' size='large' sx={{borderRadius:"12px", px:4, py:1.5, fontWeight:'bold', color:'white', borderColor:'white'}}>Live Demo</Button>
        </motion.div>
      </Box>
    </>
  )
}

function Pricing(){
  const plans=[
    {name:"Starter", price:"$19", features:["Basic Tools", "Email Support","Limited Access"]},
    {name:"Pro", price:"$49", features:["Advanced Tools", "Priority Support","Unlimited Access"],popular:true},
    {name:"Enterprise", price:"$99", features:["All Features", "Dedicated Manager","24/7 Support"]}, 
  ]
  return(
    <>
      <Container sx={{py:10}}>
        <Typography variant='h4' align='center' gutterBottom fontWeight='bold'>Pricing Plans</Typography>
        <Grid container spacing={4} justifyContent='center' sx={{mt:4}}>
          {plans.map((plan,index)=>(
            <Grid item xx={12} md={4} key={index}>
              <motion.div whiteHover={{scale:1.05}} transition={{duration:0.3}}>
                <Card elevation={6} sx={{borderRadius:'16px',position:'relative', overflow:'visible'}}>
                  {plan.popular &&(
                    <Box sx={{position:'absolute', top:-10, right:-10, bgcolor:'primary.main', color:'white', px:2, py:0.5, borderRadius:'12px', fontWeight:'bold', fontSize:'0.8rem'}}>Most Popular</Box>
                  )}
                  <CardContent>
                    <Typography variant='h6' fontWeight='bold'>{plan.name}</Typography>
                    <Typography variant='h4' sx={{my:2, fontWeight:"bold"}}>{plan.price}/mo</Typography>
                    {plan.features.map((feature,i)=>(
                      <Box key={i} sx={{display:'flex', alignItems:'center', mb:1}}>
                        <CheckCircleIcon fontSize='small' sx={{mr:1, color:'green'}}/>
                        <Typography>{feature}</Typography>
                      </Box>
                    ))}
                  </CardContent>
                  <CardActions>
                    <Button fullWidth variant='contained' sx={{borderRadius:'12px', fontWeight:'bold'}}>Choose Plan</Button>
                  </CardActions>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  )
}

function Testimonials(){
  const testimonials=[
    {name:"Alice Johnson", role:"CEO at TechComp",avatar:"Img1.jpg", text:"AI SaaS Pro transformed our workflow"},
    {name:"Bob Smith", role:"Founded at Startup",avatar:"Img2.jpg", text:"Boosted productivity in weeks"},
    {name:"Carol lee", role:"Product Manager",avatar:"Img3.jpg", text:"Highly recommend for AI Automation"},
  ]
  return(
    <>
      <Container sx={{py:10}}>
        <Typography variant='h4' align='center' gutterBottom fontWeight='bold'>What our clients Say</Typography>
        <Grid container spacing={4} sx={{mt:4}}>
          {testimonials.map((t,i)=>(
            <Grid item xs={12} md={4} key={i}>
              <motion.div whiteHover={{scale:1.05}} transition={{duration:0.3}}>
                <Card elevation={4} sx={{borderRadius:"16px", p:3, textAlign:"center"}}>
                  <Avatar src={t.avatar} sx={{width:56, height:56, mx:'auto', mb:7}}/>
                  <Typography variant='subtitle1' fontWeight='bold'>{t.name}</Typography>
                  <Typography variant='body2' color='text.secondary' sx={{mb:2}}>{t.role}</Typography>
                  <Typography variant='body1'>{t.text}</Typography>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  )
}

function FAQ(){
  const faqs=[
    {q:"How does it work?",a:"Our AI automates workflows efficiently"},
    {q:"Is there a free trial?",a:"Yes, we offer a 7-day free trial"},
    {q:"Can I cancel anytime?",a:"Absolutely, you can cancel it"}
  ]
  return(
    <>
      <Container sx={{py:10}}>
        <Typography variant='h4' align='center' gutterBottom fontWeight='bold'>Frequently Asked Questions</Typography>
        {faqs.map((faq, index)=>(
          <Accordion key={index} sx={{mt:2, borderRadius:"12px", overflow:"hidden"}}>
            <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
              <Typography fontWeight='bold'>{faq.q}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>{faq.a}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </>
  )
}

function Home(){
  return(
    <>
      <Hero/>
      <Pricing/>
      <Testimonials/>
      <FAQ/>
    </>
  )
}
function App() {
  const [mode,setMode]=useState("light");
  const theme=useMemo(()=>
    createTheme({palette:{mode}}),
    [mode]
  )

  function toggleMode(){
    setMode(prev=>(prev==="light" ?"dark":"light"));
  }
  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline/>
        <Router>
          <Navbar mode={mode} toggleMode={toggleMode}/>
          <Box sx={{mt:10}}>
            <Routes>
              <Route path='/' element={<Home/>}/>
              <Route path='/pricing' element={<Pricing/>}/>
              <Route path='/faq' element={<FAQ/>}/>
            </Routes>
          </Box>
        </Router>

      </ThemeProvider>
    </>
  )
}

export default App
