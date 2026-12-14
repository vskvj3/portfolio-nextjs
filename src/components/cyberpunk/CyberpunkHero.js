import React, { useState, useEffect, useRef } from "react";
import { ChevronsRight } from "lucide-react";
import { useRouter } from "next/router";
import { terminalResponses } from "@/data/portfolioData";

export default function CyberpunkHero() {
  const [typedText, setTypedText] = useState("");
  const [showPrompt, setShowPrompt] = useState(false);
  const [currentCommand, setCurrentCommand] = useState("");
  const [commandHistory, setCommandHistory] = useState([]);
  const terminalInputRef = useRef(null);
  const terminalContentRef = useRef(null);
  const router = useRouter();

  const whoamiText = terminalResponses.whoami;

  const handleCommand = (command) => {
    const trimmedCommand = command.trim().toLowerCase();
    let response = "";

    switch (trimmedCommand) {
      case "help":
        response = terminalResponses.help;
        break;
      case "whoami":
        response = whoamiText;
        break;
      case "clear":
        setCommandHistory([]);
        setCurrentCommand("");
        return;
      case "contact":
        response = terminalResponses.contact;
        break;
      case "projects":
        response = terminalResponses.projects;
        setTimeout(() => {
          const el = document.getElementById("projects");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 500);
        break;
      default:
        response = `bash: ${trimmedCommand}: command not found`;
    }

    setCommandHistory((prev) => [...prev, { command, response }]);
    setCurrentCommand("");
  };

  const scrollToBottom = () => {
    if (terminalContentRef.current) {
      terminalContentRef.current.scrollTop = terminalContentRef.current.scrollHeight;
    }
  };

  useEffect(() => { scrollToBottom(); }, [commandHistory]);
  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleCommand(currentCommand);
  };

  const handleTerminalClick = () => {
    if (terminalInputRef.current) terminalInputRef.current.focus();
  };

  useEffect(() => {
    if (showPrompt && window.innerWidth >= 768 && terminalInputRef.current) {
      terminalInputRef.current.focus({ preventScroll: true });
    }
  }, [showPrompt]);

  // Typing effect
  useEffect(() => {
    let currentIndex = 0;
    let typingInterval;
    setTypedText("");

    const startDelay = setTimeout(() => {
      let currentText = "";
      typingInterval = setInterval(() => {
        if (currentIndex < whoamiText.length) {
          // Retro terminal chunks (simulating 9600 baud serial dump)
          const chunkSize = Math.floor(Math.random() * 5) + 2; // 2 to 6 chars
          currentText = whoamiText.substring(0, currentIndex + chunkSize);
          setTypedText(currentText);
          currentIndex += chunkSize;
        } else {
          clearInterval(typingInterval);
          setTypedText(whoamiText);
          setShowPrompt(true);
          if (terminalInputRef.current && window.innerWidth >= 768) {
            terminalInputRef.current.focus({ preventScroll: true });
          }
        }
      }, 15);
    }, 500);

    return () => {
      clearTimeout(startDelay);
      if (typingInterval) clearInterval(typingInterval);
    };
  }, [whoamiText]);

  return (
    <section id="terminal" className="cyber-terminal-section px-4 sm:px-6 py-10 md:py-14">
      <div className="w-full max-w-5xl mx-auto">
        <div className="cyber-terminal-label">
          <span>PERSONAL SYSTEM / NODE 01</span>
          <span className="cyber-terminal-link"><i /> LINK: STABLE</span>
        </div>

        <div className="crt-monitor">
          <div className="crt-screen" onClick={handleTerminalClick}>
            <div className="crt-titlebar">
              <div className="crt-lights" aria-hidden="true">
                <i className="crt-light-red" />
                <i className="crt-light-amber" />
                <i className="crt-light-green" />
              </div>
              <span>VISAKH.VIJAY — PERSONAL TERMINAL</span>
              <span className="crt-titlebar-id">SYS.01</span>
            </div>

            <div
              ref={terminalContentRef}
              className="crt-terminal-content"
            >
              <div className="crt-boot-log" aria-label="System startup status">
                <p><span>BIOS</span> AMIBIOS · 386DX ROM</p>
                <p><span>MEMORY TEST</span> ......... 640K BASE OK</p>
                <p><span>PHOSPHOR</span> ............ P3 PERSISTENCE [OK]</p>
                <p><span>PROFILE INDEX</span> ....... MOUNTED</p>
                <p><span>PROJECT DATABASE</span> ... ONLINE</p>
                <p className="crt-boot-ready">BOOTING DOS FROM A: \IO.SYS</p>
              </div>

              <div className="flex items-center mt-6">
                <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                <p className="ml-2 text-sm sm:text-base md:text-lg">whoami</p>
              </div>
              <div className="crt-output mt-2 text-sm sm:text-base md:text-lg leading-relaxed whitespace-pre-line" aria-live="polite">
                {typedText}
                {!showPrompt && <span className="crt-cursor" aria-hidden="true" />}
              </div>

              {commandHistory.map((item, index) => (
                <div key={index} className="mt-5">
                  <div className="flex items-center">
                    <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                    <span className="ml-2 text-sm sm:text-base md:text-lg">{item.command}</span>
                  </div>
                  <div className="crt-output mt-2 text-sm sm:text-base md:text-lg leading-relaxed whitespace-pre-line">
                    {item.response}
                  </div>
                </div>
              ))}

              {showPrompt && (
                <div className="flex items-center mt-5">
                  <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <input
                    ref={terminalInputRef}
                    type="text"
                    value={currentCommand}
                    onChange={(e) => setCurrentCommand(e.target.value)}
                    onKeyDown={handleKeyPress}
                    className="crt-input ml-2 w-full min-w-0 font-mono text-sm sm:text-base md:text-lg"
                    placeholder="Type 'help' for available commands..."
                    aria-label="Terminal command"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="crt-control-row">
            <div className="crt-control-group">
              <span className="crt-control">PHOSPHOR <b>P3 / GREEN</b></span>
              <span className="crt-control">REFRESH <b>60 HZ</b></span>
              <span className="crt-control">SCAN <b>ACTIVE</b></span>
            </div>
            <span className="crt-power"><i /> POWER</span>
          </div>
        </div>

      </div>
    </section>
  );
}
