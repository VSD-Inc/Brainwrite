/** @format */

// src/components/LandingPage.js
import React from "react";

function LandingPage() {
  return (
    <div className="flex flex-col items-center bg-white">
      <div className="flex gap-5 justify-between self-stretch px-16 py-5 w-full text-base font-extrabold text-center bg-white shadow-sm max-md:flex-wrap max-md:px-5 max-md:max-w-full">
        <img
          loading="lazy"
          srcSet="https://cdn.builder.io/api/v1/image/assets/TEMP/96dbec0a08bd1396de4b86ed30a4b96c6f2bed0236bdbccbffcacdf63e3dd1d9?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&width=100 100w, https://cdn.builder.io/api/v1/image/assets/TEMP/96dbec0a08bd1396de4b86ed30a4b96c6f2bed0236bdbccbffcacdf63e3dd1d9?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&width=200 200w, https://cdn.builder.io/api/v1/image/assets/TEMP/96dbec0a08bd1396de4b86ed30a4b96c6f2bed0236bdbccbffcacdf63e3dd1d9?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&width=400 400w, https://cdn.builder.io/api/v1/image/assets/TEMP/96dbec0a08bd1396de4b86ed30a4b96c6f2bed0236bdbccbffcacdf63e3dd1d9?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&width=800 800w, https://cdn.builder.io/api/v1/image/assets/TEMP/96dbec0a08bd1396de4b86ed30a4b96c6f2bed0236bdbccbffcacdf63e3dd1d9?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&width=1200 1200w, https://cdn.builder.io/api/v1/image/assets/TEMP/96dbec0a08bd1396de4b86ed30a4b96c6f2bed0236bdbccbffcacdf63e3dd1d9?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&width=1600 1600w, https://cdn.builder.io/api/v1/image/assets/TEMP/96dbec0a08bd1396de4b86ed30a4b96c6f2bed0236bdbccbffcacdf63e3dd1d9?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&width=2000 2000w, https://cdn.builder.io/api/v1/image/assets/TEMP/96dbec0a08bd1396de4b86ed30a4b96c6f2bed0236bdbccbffcacdf63e3dd1d9?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
          className="shrink-0 my-auto max-w-full aspect-[4.76] w-[191px]"
        />
        <div className="flex gap-5 justify-between">
          <div className="justify-center px-12 py-4 whitespace-nowrap rounded-3xl border-solid border-[3px] border-sky-950 text-sky-950 max-md:px-5">
            Login
          </div>
          <div className="justify-center px-6 py-5 text-white bg-cyan-600 rounded-3xl max-md:px-5">
            Get started
          </div>
        </div>
      </div>
      <div className="flex gap-5 mt-48 w-full font-extrabold max-w-[1300px] max-md:flex-wrap max-md:mt-10 max-md:max-w-full">
        <div className="flex flex-col flex-1 self-start px-5 mt-4 max-md:max-w-full">
          <div className="text-7xl leading-[79px] text-sky-950 max-md:max-w-full max-md:text-4xl max-md:leading-[50px]">
            <span className=" text-sky-950">Better Team </span>
            <span className="text-sky-950"> Brainstorming</span>
          </div>
          <div className="mt-11 text-2xl text-black max-md:mt-10 max-md:max-w-full">
            Unlock creativity and eliminate bias with our innovative
            brainwriting tool
          </div>
          <div className="justify-center items-center px-16 py-8 mt-28 text-2xl text-white bg-cyan-600 rounded-3xl max-md:px-5 max-md:mt-10 max-md:max-w-full">
            Get started
          </div>
        </div>
        <div className="shrink-0 max-w-full bg-sky-950 bg-opacity-50 h-[450px] rounded-[30px] w-[528px]" />
      </div>
      <div className="flex flex-col self-stretch px-16 py-20 mt-72 w-full max-md:px-5 max-md:mt-10 max-md:max-w-full">
        <div className="self-center mt-7 text-7xl text-center text-white leading-[81.2px] max-md:max-w-full max-md:text-4xl">
          What is <span className="font-extrabold">Brainwriting?</span>
        </div>
        <div className="flex gap-5 items-start self-center mt-16 text-2xl font-semibold text-center text-white max-md:flex-wrap max-md:mt-10">
          <img
            loading="lazy"
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/e975d09748fd4ad847e4bf6b3360c73042bcab406151cbd1b1965a137ae33819?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
            className="shrink-0 self-start w-12 aspect-[1.54] fill-orange-200"
          />
          <div className="flex-auto self-end mt-6 max-md:max-w-full">
            Brainwriting is a group creativity technique where participants
            write down their ideas anonymously, allowing for a diverse range of
            suggestions without the influence of dominant voices or social
            biases. This method fosters equal participation and generates a
            broader array of innovative solutions by evaluating ideas on their
            own merits.
          </div>
        </div>
        <div className="flex gap-5 mt-24 ml-6 max-w-full text-2xl font-extrabold text-center text-white w-[732px] max-md:flex-wrap max-md:mt-10">
          <div className="flex-auto">TRADITIONAL BRAINSTORMING</div>
          <div className="flex-auto">BRAINWRITE.IO</div>
        </div>
        <div className="mt-5 mb-6 max-md:max-w-full">
          <div className="flex gap-5 max-md:flex-col max-md:gap-0">
            <div className="flex flex-col w-[39%] max-md:ml-0 max-md:w-full">
              <div className="flex grow gap-5 px-5 pt-6 pb-10 rounded-3xl border-2 border-white border-solid max-md:flex-wrap max-md:px-5 max-md:mt-10">
                <div className="flex flex-col items-center self-start">
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/58a3daeb0cb6691056afb9e4b51df45a3514f6adfaba69b0b1394592b467b973?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                    className="w-10 aspect-square"
                  />
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/58a3daeb0cb6691056afb9e4b51df45a3514f6adfaba69b0b1394592b467b973?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                    className="mt-14 w-10 aspect-square max-md:mt-10"
                  />
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/58a3daeb0cb6691056afb9e4b51df45a3514f6adfaba69b0b1394592b467b973?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                    className="mt-12 w-10 aspect-square max-md:mt-10"
                  />
                </div>
                <div className="flex-auto text-2xl font-semibold text-white">
                  Dominant voices overshadow shy and diverse perspectives. 
                  <br />
                  Groupthink and social proof bias influence idea support. 
                  <br />
                  Discussions often lack structure, leading to distractions and
                  poor follow-through.
                </div>
              </div>
            </div>
            <div className="flex flex-col ml-5 w-[61%] max-md:ml-0 max-md:w-full">
              <div className="flex grow gap-5 px-7 pt-6 pb-10 w-full rounded-3xl bg-sky-950 max-md:flex-wrap max-md:px-5 max-md:mt-10">
                <div className="flex flex-col items-center self-start">
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/821ef41f255c75b9faaf7fd75f233251404ed0c970d85deb587ba06b4b2c57c5?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                    className="w-10 aspect-square"
                  />
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/821ef41f255c75b9faaf7fd75f233251404ed0c970d85deb587ba06b4b2c57c5?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                    className="mt-14 w-10 aspect-square max-md:mt-10"
                  />
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/821ef41f255c75b9faaf7fd75f233251404ed0c970d85deb587ba06b4b2c57c5?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                    className="mt-12 w-10 aspect-square max-md:mt-10"
                  />
                </div>
                <div className="flex-auto text-2xl text-white max-md:max-w-full">
                  Anonymous participation allows shy individuals and diverse
                  perspectives to shine. 
                  <br />
                  Brainwrite eliminates social proof bias and groupthink,
                  ensuring each idea is evaluated on its own merits. 
                  <br />
                  Minimized distractions ensure uninterrupted idea flow, while
                  Brainwrite’s boards help track, evaluate, and prioritize ideas
                  for implementation.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-16 text-7xl font-extrabold text-sky-950 max-md:mt-10 max-md:max-w-full max-md:text-4xl">
        <span className="text-sky-950">Diversity </span>
        <span className=" text-sky-950">of Thought</span>
      </div>
      <div className="mt-8 text-2xl text-center text-sky-950 w-[582px] max-md:max-w-full">
        <span className="font-bold">
          Harness your team's collective intelligence;{" "}
        </span>
        embrace a wider spectrum of ideas.
      </div>
      <div className="mt-7 w-full max-w-[1301px] max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col max-md:gap-0">
          <div className="flex flex-col w-[54%] max-md:ml-0 max-md:w-full">
            <div className="flex flex-col text-2xl font-semibold text-center max-md:mt-10 max-md:max-w-full">
              <img
                loading="lazy"
                src="https://cdn.builder.io/api/v1/image/assets/TEMP/c62e377aec6aab67f268d1f50bd55c2f221ee8dc2243ad4e6e02b83f7797f184?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                className="self-center w-10 aspect-square"
              />
              <div className="justify-center py-8 pr-16 pl-16 mt-3.5 rounded-3xl bg-cyan-600 bg-opacity-50 text-sky-950 max-md:pr-5 max-md:pl-7 max-md:max-w-full">
                Our platform promotes anonymity and recognizes individual
                contributions, ensuring innovative ideas from every corner of
                your organization.
              </div>
              <img
                loading="lazy"
                src="https://cdn.builder.io/api/v1/image/assets/TEMP/c62e377aec6aab67f268d1f50bd55c2f221ee8dc2243ad4e6e02b83f7797f184?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                className="self-center mt-24 w-10 aspect-square max-md:mt-10"
              />
              <div className="justify-center items-center px-16 py-12 mt-5 text-white bg-cyan-600 rounded-3xl max-md:px-5 max-md:max-w-full">
                Embracing diverse viewpoints leads to more comprehensive and
                innovative solutions.
              </div>
            </div>
          </div>
          <div className="flex flex-col ml-5 w-[46%] max-md:ml-0 max-md:w-full">
            <div className="flex flex-col grow mt-28 text-2xl font-semibold text-center text-white max-md:mt-10 max-md:max-w-full">
              <img
                loading="lazy"
                src="https://cdn.builder.io/api/v1/image/assets/TEMP/c62e377aec6aab67f268d1f50bd55c2f221ee8dc2243ad4e6e02b83f7797f184?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                className="self-center w-10 aspect-square"
              />
              <div className="justify-center items-center px-16 py-12 mt-4 rounded-3xl bg-sky-950 max-md:px-5 max-md:max-w-full">
                Brainwriting fosters more creative ideas by providing a
                structured platform for diverse perspectives.
              </div>
              <img
                loading="lazy"
                src="https://cdn.builder.io/api/v1/image/assets/TEMP/c62e377aec6aab67f268d1f50bd55c2f221ee8dc2243ad4e6e02b83f7797f184?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                className="self-center mt-20 w-10 aspect-square max-md:mt-10"
              />
              <div className="justify-center items-center px-16 py-12 mt-4 rounded-3xl bg-sky-950 bg-opacity-50 w-[345px] max-md:px-5 max-md:max-w-full">
                Inclusive brainstorming harnesses the unique strengths of every
                team member.
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center self-stretch p-20 mt-28 w-full max-md:px-5 max-md:mt-10 max-md:max-w-full">
        <div className="self-start text-7xl leading-[74px] text-sky-950 max-md:max-w-full max-md:text-4xl max-md:leading-10">
          Tools for  
          <span className="font-extrabold text-sky-950">successful</span>{" "}
          brainstorming
        </div>
        <div className="mt-32 max-w-full w-[810px] max-md:mt-10">
          <div className="flex gap-5 max-md:flex-col max-md:gap-0">
            <div className="flex flex-col w-[63%] max-md:ml-0 max-md:w-full">
              <div className="flex flex-col text-2xl text-sky-950 max-md:mt-10">
                <img
                  loading="lazy"
                  src="https://cdn.builder.io/api/v1/image/assets/TEMP/818df63226b5ce5e1596a4a8c6e677a2f172d83ba218f341f56d556671542492?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                  className="aspect-square w-[50px]"
                />
                <div className="mt-6 font-extrabold">Anonymity</div>
                <div className="mt-6">
                  Foster open expression without fear of judgment.
                </div>
              </div>
            </div>
            <div className="flex flex-col ml-5 w-[37%] max-md:ml-0 max-md:w-full">
              <div className="flex flex-col grow mt-2 text-2xl text-sky-950 max-md:mt-10">
                <img
                  loading="lazy"
                  src="https://cdn.builder.io/api/v1/image/assets/TEMP/d9407999bffec0d17a4fa863fdf7cbbb01b12c41b6737473477d5a1d82e0c001?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                  className="aspect-square fill-sky-950 w-[50px]"
                />
                <div className="mt-6 font-extrabold">Customizability</div>
                <div className="mt-5">
                  Tailor the experience to your team’s needs.
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-20 mb-24 max-w-full w-[936px] max-md:my-10">
          <div className="flex gap-5 max-md:flex-col max-md:gap-0">
            <div className="flex flex-col w-6/12 max-md:ml-0 max-md:w-full">
              <div className="flex flex-col grow text-2xl text-sky-950 max-md:mt-10">
                <img
                  loading="lazy"
                  src="https://cdn.builder.io/api/v1/image/assets/TEMP/a5b58aab97005c56314ace4cf27c6fe6235b6abced526e8443128b6baf9c4332?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                  className="aspect-[1.33] fill-sky-950 w-[67px]"
                />
                <div className="mt-6 font-extrabold">Organization</div>
                <div className="mt-5">
                  Unbiased voting followed by collaborative categorization
                </div>
              </div>
            </div>
            <div className="flex flex-col ml-5 w-6/12 max-md:ml-0 max-md:w-full">
              <div className="flex flex-col grow max-md:mt-10">
                <div className="flex gap-5 justify-between self-start">
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/6bcf9ca95488fd9d2076d1d432acfe41f320c872b26bf98a5f0284d1d7c14d05?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                    className="shrink-0 aspect-square w-[50px]"
                  />
                  <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/bf551145ca7692df7f350ee09687f87708120fc6a160412a83cfd16edc626785?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
                    className="shrink-0 self-start mt-1 border-black border-solid aspect-square border-[7px] stroke-[7px] stroke-black w-[23px]"
                  />
                </div>
                <div className="mt-7 text-2xl font-extrabold text-sky-950">
                  Focus
                </div>
                <div className="mt-7 text-2xl text-sky-950">
                  Structured processes to maintain direction and productivity.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-56 text-4xl font-extrabold text-center text-sky-950 w-[489px] max-md:mt-10 max-md:max-w-full">
        Ready to Transform Your Brainstorming?
      </div>
      <div className="mt-10 text-2xl font-bold text-center text-sky-950">
        Join the Future of Ideation Today
      </div>
      <div className="mt-10 text-2xl text-center text-sky-950 w-[604px] max-md:max-w-full">
        Sign up now to be among the first to experience our groundbreaking
        brainwriting tool. Enter your email below for updates and exclusive
        early access.
      </div>
      <div className="justify-center items-start px-2.5 py-5 mt-24 max-w-full text-2xl font-bold bg-white rounded-xl border-2 border-solid border-sky-950 border-opacity-50 text-sky-950 text-opacity-30 w-[496px] max-md:pr-5 max-md:mt-10">
        Enter your email
      </div>
      <div className="justify-center items-center px-16 py-5 mt-2.5 max-w-full text-2xl font-bold text-white bg-cyan-600 rounded-xl w-[496px] max-md:px-5">
        Sign me up!
      </div>
      <div className="flex gap-2.5 mt-40 text-base text-center text-black max-md:mt-10">
        <img
          loading="lazy"
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/4bc0cb5f4848f3d692192afb686c9e2d426f86ac1b504a6aeaaef4c0c14d3c38?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
          className="shrink-0 self-start w-3.5 border-2 border-black border-solid aspect-[1.75] stroke-[2px] stroke-black"
        />
        <div>Back to Top</div>
      </div>
      <div className="flex flex-col items-end self-stretch px-20 pt-7 pb-12 mt-56 w-full text-2xl font-bold text-white bg-sky-950 max-md:px-5 max-md:mt-10 max-md:max-w-full">
        <div>Find Us</div>
        <img
          loading="lazy"
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/90f5afe5f69cd6f61d866ef5f80533399e8c15c19b9a8aa57c32ffff57c6659d?apiKey=b18afcfe443a4ed49e9c27108e0fa8fd&"
          className="mt-6 max-w-full aspect-[4.35] w-[131px]"
        />
      </div>
    </div>
  );
}

export default LandingPage;
