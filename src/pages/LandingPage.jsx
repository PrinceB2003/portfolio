import LargeCard from "../components/LargeCard";
import { Copyright } from 'lucide-react';
import { Button } from "flowbite-react";
import { motion } from "motion/react"
import { Server } from "lucide-react";
import AutoCarousel from "../components/AutoCarousel";
import hero_logo from "../assets/undraw_programming_j1zw.svg" ;
import pb from "../assets/pb.jpeg";
import hc from "../assets/h-c-gif.gif"
import quizApp from "../assets/quiz-app.png"; 
import cybHomeLab from "../assets/cybersec-homelab.png";
import { useState } from "react";



function LandingPage() { 
    const [status, setStatus] = useState("idle");

    const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.target);
    try {
        const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
        });
        setStatus(res.ok ? "success" : "error");
        if (res.ok) e.target.reset();
    } catch {
        setStatus("error");
    }
    };


    return ( 
            <> 
                <header className="flex justify-between bg-[#02010a] pt-8 pb-8 pl-8 pr-8"> 
                    <div> 
                        <h1 className="font-Header font-semibold text-[#f3eff5] text-4xl">Prince Barua</h1>
                    </div> 
                    <div className="flex gap-8 font-Text font-bold text-xl"> 
                        <a href="#about" className="text-[#f3eff5] hover:scale-125">About</a>
                        <a href="#education" className="text-[#f3eff5] hover:scale-125">Education</a>  
                        <a href="#skills" className="text-[#f3eff5] hover:scale-125">Skills</a>
                        <a href="#experience" className="text-[#f3eff5] hover:scale-125">Experience</a>
                        <a href="#projects" className="text-[#f3eff5] hover:scale-125">Projects</a>
                        <a href="#contact" className="text-[#f3eff5] hover:scale-125">Contact Me</a>
                    </div>
                </header>

            <motion.div 
                        initial={{opacity:0}}
                        animate={{opacity:1}}
                        exit={{opacity:0}} 
                        transition={{duration: 3.0}}

            > 
                <section id="hero" className="bg-[#02010a] pt-16 pb-16 min-h-[90vh] w-[100%]"> 
                    <div id="hero-content-container" className="flex justify-center items-center gap-16"> 
                        <div className="w-[35rem]">
                            <div className="mt-4 mb-4"> 
                                <h1 className=" font-Heading font-bold text-5xl text-[#f3eff5]">Hi, my name is Prince.</h1>
                            </div> 

                            <div className="mt-4 mb-4"> 
                                <h1 className=" font-Heading font-bold text-5xl text-[#f3eff5]" >Web Developer & Aspiring Cybersecurity Analyst </h1>
                            </div>

                            <div id="hero-btn-container" className="flex gap-4 mt-8 mb-8"> 
                                <div> 
                                    <Button >Contact Me</Button>
                                </div>

                                <div> 
                                    <a href="https://www.linkedin.com/in/prince-barua/" target="_blank"> 
                                        <img className="h-[2.5rem] w-[2.5rem]  hover:scale-125"src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg" />
                                    </a>
                                </div>


                                <div> 
                                    <a href="https://github.com/PrinceB2003" target="_blank">                                                                                
                                        <img className="h-[2.5rem] w-[2.5rem]  hover:scale-125 brightness-[50]" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original-wordmark.svg"/>
                                    </a>
                                </div>

                            </div>
                        </div>

                        

                        <div id="img-wrapper" className=" rounded-full flex justify-center items-center" > 

                            <div className="flex flex-col "> 
                                    <div className="w-[50%]"> 

                                    </div> 

                                    <div className=""> 
                                        <img className="h-[40rem] w-[40rem]" src={hero_logo}></img>
                                    </div>
                                </div>
                        </div>
                        
                    </div>   
                </section>
             </motion.div> 

            <motion.div 
                initial={{opacity:0}}
                whileInView={{opacity:1}} 
                exit={{opacity:0}}
                viewport={{margin:"-200px"}}
                transition={{duration:1.0}}
            > 
                <section id="about" className="bg-[#02010a] pt-16 pb-16 min-h-[90vh] w-[100%]"> 
                    <div id="about-wrapper">
                
                            <div className="mb-8"> 
                                <h1 className="font-Heading font-bold text-5xl text-[#f3eff5] text-center"> About Me</h1>   
                            </div>

                        <div className="flex justify-center gap-8">
                            <div> 
                                <img className="h-[20rem] w-[18rem]" src={pb}></img>
                            </div>
                            <LargeCard> 
                                <div className="w-[40rem] p-2"> 
                                    <p className="text-[#f3eff5] font-medium font-Text text-xl">  
                                    I'm a Computer Science graduate with experience in front-end development, cybersecurity, and data processing. 
                                    I enjoy building responsive web applications using React and Tailwind CSS. Through internships, fellowships, and personal projects, I've gained hands-on experience with web development and cybersecurity tools such as Splunk, Wireshark, and Kali Linux.
                                    In my current role, I process and review high volumes of data while maintaining a 97%+ accuracy rate.  
                                    This has strengthened my attention to detail, problem-solving, and time management skills.  
                                    I'm continuing to develop my technical skills and explore opportunities in IT, front-end development, and cybersecurity.   </p>
                                </div>
                            </LargeCard>
                        </div>
                    </div>
                </section> 
        </motion.div>

            <motion.div 
                initial={{opacity:0}}
                whileInView={{opacity:1}} 
                exit={{opacity:0}}
                viewport={{margin:"-200px"}}
                transition={{duration:1.0}}
            > 
                <section id="education" className="bg-[#02010a] min-h-[90vh] w-[100%]"> 
                    <div id="education" className="flex flex-col justify-center items-center gap-8"> 
                            <div> 
                                <h1 className="font-Heading font-bold text-5xl text-center text-[#f3eff5]">Education </h1>
                            </div> 

                            <div className="text-center text-[#f3eff5] w-[50%] bg-[#046307] h-fit p-2 rounded-xl bg-linear-to-b from-[#192BC2] to-[#0e0e52]"> 
                                <h2 className="font-SubHeading font-semibold text-2xl">Queens College</h2> 
                                <p className="text-[#f3eff5] font-medium font-Text"> Relevant Coursework: Data Structures, Algorithm Analysis, Database Management, Computer Architecture, Data
                                                          Communication, Post Quantum Cryptography, Operating Systems Principles
                                </p>
                            </div>  
                                
                                <div className="flex justify-center"> 
                                    <div className="w-[50%] bg-[#046307] h-fit p-2 rounded-xl bg-linear-to-b from-[#192BC2] to-[#0e0e52]"> 
                                        <h2 className="font-SubHeading font-semibold text-2xl text-center text-[#f3eff5] ">Codepath CYB 102 </h2>
                                        <p className="text-[#f3eff5] font-medium font-Text">  
                                            A 10-week intermediate course focused on Blue Team defense operations, covering endpoint and network monitoring, incident response, and threat intelligence using industry tools like Wireshark, Wazuh, and Splunk.  
                                            Completed hands-on projects in log analysis, intrusion detection, SIEM operations, and threat hunting, finishing with a team capstone demonstrating security operations skills.
                                        </p>
                                    </div>
                                </div>
                             
                                <div className="flex justify-center"> 
                                    <div className="w-[50%] bg-[#046307] h-fit p-2 rounded-xl bg-linear-to-b from-[#192BC2] to-[#0e0e52] ">  
                                        <h2 className="font-SubHeading font-semibold text-2xl text-center text-[#f3eff5] ">Codepath CYB 101</h2>
                                        <p className="text-[#f3eff5] font-medium font-Text"> 
                                            A 10-week foundational course covering core cybersecurity concepts including Linux systems, password security, network exploitation, malware detection, and social engineering through hands-on labs with tools like Metasploit and CyberChef.  
                                            Completed weekly projects in cryptography CTFs, SSH encryption, password cracking, DNS exploits, and threat analysis, finishing with a team capstone presenting cybersecurity investment proposals.
                                        </p>
                                    </div>
                                </div>   
                            

                        </div>
                </section>
        </motion.div>

                <section id="skills" className="bg-[#02010a] pt-16 pb-16 overflow-hidden "> 
                    <div className="mb-8"> 
                        <h1 className="font-Heading font-bold text-5xl text-[#f3eff5] text-center"> Skills</h1>
                    </div> 
{/* 
                    <div id="skills-carousel" className="">  */}
                      <AutoCarousel/>
                    {/* </div> */}
                    

                </section>

            <motion.div 
                initial={{opacity:0}}
                whileInView={{opacity:1}} 
                exit={{opacity:0}}
                viewport={{margin:"-200px"}}
                transition={{duration:1.0}}
            >    
                <section id="experience" className="bg-[#02010a] pt-16 pb-16 min-h-screen w-[100%]">
                    <div className="mb-8 " > 
                        <h1 className="font-Heading font-bold text-5xl text-[#f3eff5] text-center"> My Experience</h1>
                    </div>

                    <div id="exp-container" className="flex flex-col justify-center items-center gap-8"> 
                        <div id="exp-2-container" className="flex justify-center items-center gap-8"> 
                            <div id="exp2-info" className="w-[50%] max-w-[75%] bg-linear-to-b from-[#192BC2] to-[#0e0e52] rounded-xl p-4"> 
                                    <div className="mb-2"> 
                                        <h2 className="font-SubHeading font-bold text-3xl text-[#f3eff5]">Processing Specialist - Supporting Verra Mobility </h2>
                                    </div> 
                                    <div className="mb-2"> 
                                        <p className="font-Text font-semibold text-xl text-[#f3eff5]">March 2026 - Present</p>
                                    </div> 
                                    <div className="mb-2"> 
                                        <h2 className="font-SubHeading font-bold text-xl text-[#f3eff5]"> What I do:</h2>
                                    </div> 
                                
                                    <div> 
                                        <ul className=""> 
                                            <li> 
                                                <p className="font-Text text-[#f3eff5]"> Process 1000+ traffic violation events daily (bus lane, red light violations), maintaining a 97%+ quality accuracy score while meeting strict daily
                                                                                         production deadlines. 
                                                </p>  
                                            </li>

                                            <li>  
                                                <p className="font-Text text-[#f3eff5]">
                                                    Perform data entry, document auditing, and quality control across all processed records, working quickly and efficiently to sustain high-volume
                                                    output without sacrificing accuracy.
                                                </p>
                                            </li> 

                                            <li>  
                                                <p className="font-Text text-[#f3eff5]"> 
                                                    Conduct Verify Notice (VN) reviews of events processed by fellow specialists, ensuring department-wide accuracy standards are consistently met
                                                    on time.
                                                </p>
                                            </li>
                                        </ul>
                                    </div>
                                </div>    
                        
                        </div>

                        <div id="exp-1-container" className="flex justify-center items-center gap-8  "> 
                            <div id="exp1-info" className=" flex w-[50%] max-w-[75%] bg-linear-to-b from-[#192BC2] to-[#0e0e52] rounded-xl p-4"> 
                                <div id="exp-1-text" className="w-[50%] l-[75%]">  
                                    <div className="mb-2"> 
                                        <h2 className="font-SubHeading font-bold text-3xl text-[#f3eff5]">Technology Intern at theHipe </h2>
                                    </div> 
                                    <div className="mb-2"> 
                                        <p className="font-Text font-semibold text-xl text-[#f3eff5]">July 2025 - December 2025</p>
                                    </div> 
                                    <div className="mb-2"> 
                                        <h2 className="font-SubHeading font-bold text-xl text-[#f3eff5]"> What I worked on:</h2>
                                    </div> 
                                    <div className="mb-2"> 
                                        
                                        <p className="font-Text text-[#f3eff5]">HIPE-Cyber is a cybersecurity community platform designed for 200,000+ CUNY students. It provides discussion forums, security news, events, networking, and collaborative learning resources. </p>
                                    </div>
                                    <div> 
                                        <ul className=""> 
                                            <li> 
                                                <p className="font-Text text-[#f3eff5]"> Developed the platform using React and Tailwind CSS.
                                                </p>  
                                            </li>

                                            <li>  
                                                <p className="font-Text text-[#f3eff5]">
                                                   Collaborated with interns to gather feedback and improve user experience.
                                                </p>    
                                            </li> 

                                            <li>  
                                                <p className="font-Text text-[#f3eff5]"> 
                                                    Designed and refined the interface for accessibility and usability while troubleshooting UI and development issues.
                                                </p>
                                            </li>
                                        </ul>
                                    </div>
                            </div>   

                            <div id="exp-1-image" className="w-[50%] flex flex-col justify-center items-center" >    
                                <div id="exp1-link" className="flex flex-col justify-center items-center gap-8"> 
                                    <div id="link-img" className="mb-2"> 
                                        <a href="https://hipe-cyber.vercel.app/" target="_blank"> 
                                            <img src={hc} className="h-[10rem] w-[20rem] ease-in-out hover:animate-bounce"></img>
                                        </a>
                                    </div>
                                <div id="link" className="mb-2"> 
                                    <a href="https://hipe-cyber.vercel.app/" target="_blank" className="font-Text text-[#f3eff5] bg-[#0066FF] p-2 rounded-lg hover:bg-[#1e40af]"> 
                                        Vist Hipe-Cyber 
                                    </a>
                                </div>
                            </div>
                        </div>

                            </div>

                            {/* <div id="exp1-link" className="flex flex-col justify-center items-center gap-8">  */}
                                {/* <div id="link-img" className="mb-2"> 
                                    <a href="https://hipe-cyber.vercel.app/" target="_blank"> 
                                        <img src={hc} className="h-[10rem] w-[20rem] ease-in-out hover:animate-bounce"></img>
                                    </a>
                                </div> */}
                                {/* <div id="link" className="mb-2"> 
                                    <a href="https://hipe-cyber.vercel.app/" target="_blank" className="font-Text text-[#f3eff5] bg-[#0066FF] p-2 rounded-lg hover:bg-[#1e40af]"> 
                                        Vist Hipe-Cyber 
                                    </a>
                                </div> */}
                            {/* </div> */}

                        </div>
                     </div>
                </section> 
            </motion.div>
                <section id="projects" className="bg-[#02010a] pt-16 pb-16 min-h-screen w-[100%]"> 
                    <div className="mb-8"> 
                        <h1 className="font-Heading font-bold text-5xl text-[#f3eff5] text-center"> My Projects</h1>    
                    </div> 

                    <div id="project-container" className="flex gap-4 justify-center items-center "> 
                        <div id="project-1" className="w-[25rem] flex flex-col gap-2 justify-center items-center"> 
                            
                            <div className=""> 
                                <img src={quizApp}></img>
                            </div>
                            
                            <div className="text-center font-SubHeading"> 
                                <h2 className="text-[#f3eff5] text-3xl">Quiz App</h2>
                            </div>


                            <div className="text-center font-Text bg-linear-to-b from-[#192BC2] to-[#0e0e52] rounded-xl p-2"> 
                                <p className="text-[#f3eff5]">Led front-end development for a quiz application, designing responsive interfaces and implementing logic to dynamically display randomized questions from a 500+ entry database.  
                                    Collaborated with a backend developer to integrate server-side functionality and ensure seamless user experience. 
                                </p>
                            </div>
                            
                            <div className="mt-4 mb-4 ">
                                <a href="https://maysoonprincequizapp.netlify.app/login" target="_blank" className="font-Text text-[#f3eff5] bg-[#0066FF] p-2 rounded-lg hover:bg-[#1e40af]"> 
                                    View Project
                                </a>
                            </div>
                        </div> 

                        <div id="project-2" className="w-[25rem] flex flex-col gap-2 justify-center items-center"> 
                            
                            <div className="h-[15rem] w-[15rem]"> 
                                <img src={cybHomeLab}></img>
                            </div>

                            <div className="text-center font-SubHeading">  
                               <h2 className="text-[#f3eff5] text-2xl">Cybersecurity Home Lab</h2> 
                            </div>

                            <div className="text-center font-Text bg-linear-to-b from-[#192BC2] to-[#0e0e52] rounded-xl p-2"> 
                                <p className="text-[#f3eff5]"> Designed and configured a cybersecurity home lab using VirtualBox with Windows and Kali Linux to simulate real-world security scenarios.  
                                    Deployed and analyzed malware in controlled environments using Splunk for system telemetry monitoring and anomaly detection. 
                                </p>
                            </div> 

                        </div>

                        <div id="project-3" className="w-[25rem] flex flex-col gap-2 justify-center items-center">
                            <div className="h-[15rem] w-[15rem]"> 
                                <Server size={32} color={"#f3eff5"}/>
                            </div>
                            <div className="text-center font-SubHeading"> 
                                <h2 className="text-[#f3eff5] text-2xl">IT Home Lab - Active Directory</h2>
                            </div>
                            <div className="text-center font-Text bg-linear-to-b from-[#192BC2] to-[#0e0e52] rounded-xl p-2">
                                <div className="text-center font-SubHeading"> 
                                    <p className="text-[#f3eff5]">Deployed and configured an IT Home lab utilizing active directory in a windows environment</p>
                                </div> 
                                <div className="text-center font-SubHeading"> 
                                    <p className="text-[#f3eff5]">Performed actions such as</p>    
                                </div>
                                <div> 
                                    <ul> 
                                        <li className="text-[#f3eff5]"> Adding new users to a domain </li>
                                        <li className="text-[#f3eff5]"> Configured DNS, static IP addressing, and AD-based user account and access management. </li>
                                        <li className="text-[#f3eff5]"> </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    

                </section> 

                <section id="contact" className="pt-16 pb-16 min-h-screen flex justify-center items-center">
                    <div id="form-container" className="bg-[#02010a] h-full w-full max-w-[50rem]">

                        <form
                        name="contact-me"
                        method="POST"
                        onSubmit={handleSubmit}
                        className="min-h-[18rem] font-Text bg-linear-to-b from-[#192BC2] to-[#0e0e52] rounded-xl p-2 flex flex-col"
                        >
                        <input type="hidden" name="form-name" value="contact-me" />
                        <p hidden>
                            <label>Don't fill this out: <input name="bot-field" /></label>
                        </p>

                        <div id="form-content">
                            <div>
                            <h1 className="font-Heading font-bold text-5xl text-[#f3eff5] text-center">Contact Me</h1>
                            </div>

                            <div className="pt-2 pb-2">
                            <label htmlFor="contact-name" className="text-[#f3eff5] font-SubHeading text-2xl">Name:</label>
                            <input
                                name="contact-name"
                                type="text"
                                required
                                id="contact-name"
                                placeholder="Enter your name."
                                className="text-[#f3eff5] font-Text text-xl w-full py-2 px-4 bg-transparent border border-[#f3eff5]/40 rounded"
                            />
                            </div>

                            <div className="pt-2 pb-2">
                            <label htmlFor="contact-email" className="text-[#f3eff5] font-SubHeading text-2xl">Email:</label>
                            <input
                                name="contact-email"
                                type="email"
                                required
                                id="contact-email"
                                placeholder="Enter your email address."
                                className="text-[#f3eff5] font-Text text-xl w-full py-2 px-4 bg-transparent border border-[#f3eff5]/40 rounded"
                            />
                            </div>

                            <div className="pt-2 pb-2">
                            <label htmlFor="contact-message" className="text-[#f3eff5] font-SubHeading text-2xl">Message:</label>
                            <textarea
                                name="contact-message"
                                rows={4}
                                required
                                id="contact-message"
                                placeholder="Enter your message."
                                className="text-[#f3eff5] font-Text text-xl w-full py-2 px-4 bg-transparent border border-[#f3eff5]/40 rounded"
                            />
                            </div>

                            <div className="flex justify-end items-center gap-4 pt-2 pb-2">
                            {status === "success" && <p className="text-[#f3eff5]">Thanks, I'll get back to you.</p>}
                            {status === "error" && <p className="text-[#f3eff5]">Something went wrong. Please try again.</p>}
                            <button
                                type="submit"
                                disabled={status === "sending"}
                                className="bg-[#f3eff5] rounded-xl h-fit w-fit px-4 py-2"
                            >
                                {status === "sending" ? "Sending..." : "Send"}
                            </button>
                            </div>
                        </div>
                        </form>
                    </div>
                    </section>

                <footer  className="bg-[#02010a]  pt-8 pb-16"> 
                    <div className="flex gap-2 justify-center items-center"> 
                        <Copyright size={32} color={"#f3eff5"}/> 
                        <h1 className="font-Header font-bold text-5xl text-[#f3eff5] text-center">Prince Barua</h1>
                    </div>
                    
                </footer>



            
            
            
            
            
            </>

    )


}

export default LandingPage;