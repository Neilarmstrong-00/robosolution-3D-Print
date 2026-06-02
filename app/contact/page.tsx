"use client";

import { useState, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";

function ContactFormContent() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get("product");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [experienceLevel, setExperienceLevel] = useState<"beginner" | "advanced" | "">("");
  
  const [material, setMaterial] = useState("");
  const [infill, setInfill] = useState("");
  const [layerHeight, setLayerHeight] = useState("");

  const productNames: Record<string, string> = {
    "desk-name-plate": "Desk Name Plate",
    "keychains": "3D Printed Keychains",
    "geometric-planter": "Geometric Planter",
    "cable-clip": "Under-Desk Cable Clip",
    "fidget-toys": "Articulated Desk Toys / Fidgets",
    "custom-enclosures": "Custom Enclosures",
    "custom-designs": "Custom Designs & Ideas",
    "custom-logos": "Custom Logos"
  };

  const selectedProductName = productParam && productNames[productParam] ? productNames[productParam] : null;

  const isPreDesigned = productParam && productParam !== "custom-designs";
  const hideExperienceLevel = isPreDesigned;
  const showFileLink = !productParam || ["custom-designs", "custom-enclosures", "desk-name-plate", "keychains", "custom-logos"].includes(productParam);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    const formData = new FormData(event.currentTarget);
    
    // Add Web3Forms Access Key
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "");
    
    // Custom logic to flag email based on choice
    const isAdvanced = experienceLevel === "advanced";
    const subjectPrefix = isAdvanced ? "[Technical Spec Sheet]" : "[Requires Consultation]";
    const name = formData.get("name") || "Customer";
    
    const productTag = selectedProductName ? ` [${selectedProductName}]` : "";
    
    formData.append("subject", `${subjectPrefix}${productTag} New 3D Print Inquiry from ${name}`);
    formData.append("from_name", "Robo Solutions - 3D Printing");

    if (selectedProductName) {
      formData.append("Selected Product Category", selectedProductName);
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus("success");
        (event.target as HTMLFormElement).reset();
        setExperienceLevel("");
        setMaterial("");
        setInfill("");
        setLayerHeight("");
      } else {
        console.error("Web3Forms Error:", data);
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-robo-dark pt-32 pb-24 relative overflow-hidden flex items-center justify-center">
      {/* Background styling */}
      <div className="absolute top-1/4 right-0 w-1/2 h-1/2 bg-robo-blue/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-1/3 h-1/3 bg-robo-cyan/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Link href="/#catalogue" className="inline-flex items-center text-robo-cyan hover:text-white transition-colors mb-8">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Catalogue
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-robo-gray/50 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 shadow-[0_0_40px_rgba(0,240,255,0.05)]"
        >
          <div className="text-center mb-10">
            <h1 className="font-orbitron text-3xl md:text-5xl font-bold mb-4">
              {selectedProductName ? (
                <>Order a <span className="text-robo-cyan">{selectedProductName}</span></>
              ) : (
                <>Start a <span className="text-robo-cyan">Print Order</span></>
              )}
            </h1>
            <p className="text-robo-text/80">
              Submit your 3D models or ideas. We'll bring them to life!
            </p>
          </div>

          {submitStatus === "success" ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12 text-center"
            >
              <CheckCircle className="w-20 h-20 text-robo-cyan mb-6" />
              <h2 className="text-2xl font-bold text-white mb-2">Inquiry Sent!</h2>
              <p className="text-robo-text/80 mb-8">Thank you for reaching out. Our sales team will review your requirements and get back to you shortly with a personalized price quote and next steps.</p>
              <Link 
                href="/"
                className="px-8 py-3 bg-robo-cyan text-robo-dark font-bold rounded-full hover:scale-105 hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.3)]"
              >
                Return to Homepage
              </Link>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Spam Protection */}
              <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-white ml-1">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-robo-cyan focus:ring-1 focus:ring-robo-cyan transition-all"
                    placeholder="Raghav Patil"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-white ml-1">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-robo-cyan focus:ring-1 focus:ring-robo-cyan transition-all"
                    placeholder="raghav@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-white ml-1">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    required
                    className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-robo-cyan focus:ring-1 focus:ring-robo-cyan transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              {/* Dynamic Product Fields Section */}
              <AnimatePresence>
                {productParam && productParam !== "custom-designs" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="bg-robo-dark/30 border border-robo-cyan/30 rounded-2xl p-6 space-y-6 mb-6"
                  >
                    <h3 className="text-robo-cyan font-bold font-orbitron border-b border-white/10 pb-2 mb-4">
                      {selectedProductName} Details
                    </h3>

                    {productParam === "desk-name-plate" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="plateNameText" className="text-sm font-medium text-white ml-1">Name / Text to Display</label>
                          <input type="text" name="Desk Plate Text" id="plateNameText" className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-robo-cyan transition-all" placeholder="e.g. Dr. Raghav Patil" />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="plateFont" className="text-sm font-medium text-white ml-1">Font Style Preference</label>
                          <select name="Desk Plate Font" id="plateFont" className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-robo-cyan transition-all appearance-none [&>option]:bg-robo-dark">
                            <option value="Modern/Clean">Modern / Clean</option>
                            <option value="Classic/Serif">Classic / Serif</option>
                            <option value="Sci-Fi/Tech">Sci-Fi / Tech (Orbitron)</option>
                            <option value="Other">Other (Specify in notes)</option>
                          </select>
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <label htmlFor="plateColor" className="text-sm font-medium text-white ml-1">Color / Multi-Color Configuration</label>
                          <select name="Desk Plate Color" id="plateColor" className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-robo-cyan transition-all appearance-none [&>option]:bg-robo-dark">
                            <option value="Single Color (Standard)">Single Color (Standard)</option>
                            <option value="Multi-Color (Dual Extrusion / Base + Text Color)">Multi-Color (Base color + Text color - specify below)</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {productParam === "keychains" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="keychainText" className="text-sm font-medium text-white ml-1">Text on Keychain</label>
                          <input type="text" name="Keychain Text" id="keychainText" className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-robo-cyan transition-all" placeholder="e.g. ROBO" />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="ringHole" className="text-sm font-medium text-white ml-1">Ring Hole Location</label>
                          <select name="Keychain Hole Location" id="ringHole" className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-robo-cyan transition-all appearance-none [&>option]:bg-robo-dark">
                            <option value="Top Center">Top Center</option>
                            <option value="Top Left Corner">Top Left Corner</option>
                            <option value="No Hole">No Hole</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {productParam === "geometric-planter" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="planterSize" className="text-sm font-medium text-white ml-1">Size / Dimensions</label>
                          <select name="Planter Size" id="planterSize" className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-robo-cyan transition-all appearance-none [&>option]:bg-robo-dark">
                            <option value="Small (3 inch)">Small (3 inch)</option>
                            <option value="Medium (5 inch)">Medium (5 inch)</option>
                            <option value="Large (8 inch)">Large (8 inch)</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="drainageHole" className="text-sm font-medium text-white ml-1">Include Drainage Hole?</label>
                          <select name="Planter Drainage" id="drainageHole" className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-robo-cyan transition-all appearance-none [&>option]:bg-robo-dark">
                            <option value="Yes">Yes</option>
                            <option value="No">No (Use as cachepot)</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {productParam === "cable-clip" && (
                      <div className="grid grid-cols-1 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="deskThickness" className="text-sm font-medium text-white ml-1">Desk Thickness (in mm, approx)</label>
                          <input type="text" name="Desk Thickness (mm)" id="deskThickness" className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-robo-cyan transition-all" placeholder="e.g. 25mm" />
                        </div>
                      </div>
                    )}

                    {productParam === "fidget-toys" && (
                      <div className="grid grid-cols-1 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="toyType" className="text-sm font-medium text-white ml-1">Type of Articulated Toy</label>
                          <select name="Fidget Toy Type" id="toyType" className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-robo-cyan transition-all appearance-none [&>option]:bg-robo-dark">
                            <option value="Articulated Dragon">Articulated Dragon</option>
                            <option value="Articulated Octopus">Articulated Octopus</option>
                            <option value="Infinity Cube / Fidget">Infinity Cube / Fidget</option>
                            <option value="Other (Specify in notes)">Other (Specify in notes)</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {productParam === "custom-enclosures" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label htmlFor="enclosureDims" className="text-sm font-medium text-white ml-1">Dimensions (L x W x H)</label>
                          <input type="text" name="Enclosure Dimensions" id="enclosureDims" className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-robo-cyan transition-all" placeholder="e.g. 100mm x 80mm x 40mm" />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="enclosurePorts" className="text-sm font-medium text-white ml-1">Number of Port Cutouts</label>
                          <input type="number" name="Enclosure Ports Count" id="enclosurePorts" className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-robo-cyan transition-all" placeholder="e.g. 2 (USB, Power)" />
                        </div>
                      </div>
                    )}

                    <p className="text-xs text-robo-text/60 ml-1">Note: Upload custom logos or reference designs in the attachment section below.</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {!hideExperienceLevel && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2"
                  >
                    <label htmlFor="experience" className="text-sm font-medium text-white ml-1">Your 3D Printing Experience Level *</label>
                    <select
                      name="experience"
                      id="experience"
                      required={!hideExperienceLevel}
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value as "beginner" | "advanced" | "")}
                      className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-robo-cyan focus:ring-1 focus:ring-robo-cyan transition-all appearance-none [&>option]:bg-robo-dark [&>option]:text-white"
                    >
                      <option value="" disabled>Select your experience level...</option>
                      <option value="beginner">Beginner / To Be Discussed (Need recommendations)</option>
                      <option value="advanced">Advanced / Manual Mode (I know exactly what I want)</option>
                    </select>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {experienceLevel === "beginner" && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-6 overflow-hidden pt-2"
                  >
                    <div className="bg-robo-blue/10 border border-robo-blue/30 rounded-xl p-4 mb-4">
                      <p className="text-sm text-robo-blue">
                        Don't worry about the technical details! Attach your file or describe your idea, and our engineers will contact you via call or message to recommend the best materials and settings.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="useCase" className="text-sm font-medium text-white ml-1">Intended Use Case *</label>
                      <select
                        name="useCase"
                        id="useCase"
                        required={experienceLevel === "beginner"}
                        className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-robo-cyan focus:ring-1 focus:ring-robo-cyan transition-all appearance-none [&>option]:bg-robo-dark [&>option]:text-white"
                      >
                        <option value="" disabled selected>Select an intended use case...</option>
                        <option value="Decorative">Decorative / Display</option>
                        <option value="Mechanical">Mechanical / Functional part</option>
                        <option value="Prototype">Prototype</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </motion.div>
                )}

                {experienceLevel === "advanced" && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-6 overflow-hidden pt-2"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="material" className="text-sm font-medium text-white ml-1">Material Preference *</label>
                        <select
                          name="material"
                          id="material"
                          required={experienceLevel === "advanced"}
                          value={material}
                          onChange={(e) => setMaterial(e.target.value)}
                          className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-robo-cyan focus:ring-1 focus:ring-robo-cyan transition-all appearance-none [&>option]:bg-robo-dark [&>option]:text-white"
                        >
                          <option value="" disabled>Select material...</option>
                          <option value="PLA">PLA</option>
                          <option value="PETG">PETG</option>
                          <option value="ABS">ABS</option>
                          <option value="TPU">TPU (Flexible)</option>
                          <option value="Other">Other (Please specify)</option>
                        </select>
                        {material === "Other" && (
                          <motion.input
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            type="text"
                            name="customMaterial"
                            required
                            placeholder="Specify material..."
                            className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 mt-3 text-white focus:outline-none focus:border-robo-cyan focus:ring-1 focus:ring-robo-cyan transition-all"
                          />
                        )}
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="infill" className="text-sm font-medium text-white ml-1">Infill Percentage *</label>
                        <select
                          name="infill"
                          id="infill"
                          required={experienceLevel === "advanced"}
                          value={infill}
                          onChange={(e) => setInfill(e.target.value)}
                          className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-robo-cyan focus:ring-1 focus:ring-robo-cyan transition-all appearance-none [&>option]:bg-robo-dark [&>option]:text-white"
                        >
                          <option value="" disabled>Select infill...</option>
                          <option value="10%">10%</option>
                          <option value="20%">20% (Standard)</option>
                          <option value="50%">50%</option>
                          <option value="100%">100% (Solid)</option>
                          <option value="Other">Other (Please specify)</option>
                        </select>
                        {infill === "Other" && (
                          <motion.input
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            type="text"
                            name="customInfill"
                            required
                            placeholder="e.g. 35%"
                            className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 mt-3 text-white focus:outline-none focus:border-robo-cyan focus:ring-1 focus:ring-robo-cyan transition-all"
                          />
                        )}
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="layerHeight" className="text-sm font-medium text-white ml-1">Layer Height *</label>
                        <select
                          name="layerHeight"
                          id="layerHeight"
                          required={experienceLevel === "advanced"}
                          value={layerHeight}
                          onChange={(e) => setLayerHeight(e.target.value)}
                          className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-robo-cyan focus:ring-1 focus:ring-robo-cyan transition-all appearance-none [&>option]:bg-robo-dark [&>option]:text-white"
                        >
                          <option value="" disabled>Select layer height...</option>
                          <option value="0.12mm">0.12mm (High Detail)</option>
                          <option value="0.20mm">0.20mm (Standard)</option>
                          <option value="0.28mm">0.28mm (Draft/Fast)</option>
                          <option value="Other">Other (Please specify)</option>
                        </select>
                        {layerHeight === "Other" && (
                          <motion.input
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            type="text"
                            name="customLayerHeight"
                            required
                            placeholder="e.g. 0.16mm"
                            className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 mt-3 text-white focus:outline-none focus:border-robo-cyan focus:ring-1 focus:ring-robo-cyan transition-all"
                          />
                        )}
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="color" className="text-sm font-medium text-white ml-1">Color Preference</label>
                        <input
                          type="text"
                          name="color"
                          id="color"
                          className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-robo-cyan focus:ring-1 focus:ring-robo-cyan transition-all"
                          placeholder="e.g. Black, White, Neon Green"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {showFileLink && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <div className="space-y-2">
                      <label htmlFor="attachmentLink" className="text-sm font-medium text-white ml-1">Link to 3D File / Custom Logo (Google Drive, Dropbox, WeTransfer)</label>
                      <input
                        type="url"
                        name="File Link"
                        id="attachmentLink"
                        className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-robo-cyan focus:ring-1 focus:ring-robo-cyan transition-all"
                        placeholder="https://drive.google.com/..."
                      />
                      <p className="text-xs text-robo-text/60 ml-1">For security and size limits, please upload your STL, OBJ, or STEP files to a cloud drive and paste the shareable link here. Make sure the link is set to "Anyone with the link can view".</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-white ml-1">Message from User (Additional Notes) *</label>
                <textarea
                  name="message"
                  id="message"
                  required
                  rows={4}
                  className="w-full bg-robo-dark/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-robo-cyan focus:ring-1 focus:ring-robo-cyan transition-all resize-none"
                  placeholder={experienceLevel === "advanced" ? "Any specific orientation or special instructions..." : "Describe your idea or what you want us to make..."}
                ></textarea>
              </div>

              {submitStatus === "error" && (
                <div className="flex items-center text-red-400 text-sm mt-2">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Something went wrong. Please ensure your files are not too large or try again later.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-robo-cyan text-robo-dark font-bold text-lg rounded-xl px-8 py-4 mt-4 shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:scale-[1.02] hover:bg-white hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Sending Request...
                  </>
                ) : (
                  <>
                    Submit Order Request <Send className="w-5 h-5 ml-2" />
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-robo-dark pt-32 pb-24 flex items-center justify-center text-robo-cyan font-orbitron text-xl">Loading...</div>}>
      <ContactFormContent />
    </Suspense>
  );
}
