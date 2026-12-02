import Head from "next/head";
import Link from "next/link";
import util from "../../styles/util.module.css";
import { getAllPostIds, getPostData } from "../../lib/posts";

export async function getStaticProps({ params }) {
  const postData = await getPostData(params.id);
  return {
    props: {
      postData,
    },
  };
}
export async function getStaticPaths() {
  const paths = getAllPostIds();
  return {
    paths,
    fallback: false,
  };
}

export default function Post({ postData }) {
  return (
    <>
      <Head>
        <title> {postData.title}</title>
        <meta name="description" content={postData.contentHtml} />
        <link rel="icon" href="/favicon.gif" />{" "}
        <meta property="og:image" content="https://www.sj.land/og/index.png" />
      </Head>
      <main className={util.page} id="aboutPage">
        <div className={util.pageColumn}>
          <nav aria-label="Post navigation" style={{ marginBottom: "1.5rem" }}>
            <Link href="/writing" className={`${util.description} ${util.normalLink}`}>
              ← Writing
            </Link>
          </nav>
          <h1 className={util.header}>{postData.title}</h1>
          <div className={util.inset}>
            <p className={util.description}>{postData.date}</p>
            <div className={util.read} style={{ margin: "2rem 0rem 0rem 0rem" }}>
              <div dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
