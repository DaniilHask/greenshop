import Container from "../layout/Container";
import { PostsCatd } from "../components/PostsCard/PostsCard";
export default function Posts() {
  return (
    <section>
      <Container className="xl:pt-[138px] pt-[85px]">
        <h2 className="text-[24px] xl:text-[30px] text-[#3D3D3D] font-bold text-center">
          Our Blog Posts
        </h2>
        <div className="flex justify-center ">
          <p className="text-[#727272] text-center xl:w-full w-[290px]">
            We are an online plant shop offering a wide range of cheap and
            trendy plants.{" "}
          </p>
        </div>
        <div className="flex xl:flex-row gap-[44px] items-center justify-center pt-[35px] flex-col">
          <PostsCatd
            title="Cactus & Succulent Care Tips"
            subtitle="Cacti are succulents are easy care plants for any home or patio."
            data="September 12  I Read in 6 minutes"
            image={"/posts/post1.jpg"}
          />
          <PostsCatd
            title="Top 10 Succulents for Your Home"
            subtitle="Best in hanging baskets. Prefers medium to high light."
            data="September 13  I Read in 2 minutes"
            image={"/posts/post2.jpg"}
          />
          <PostsCatd
            title="Cactus & Succulent Care Tips"
            subtitle="Cacti and succulents thrive in containers and because most are.."
            data="September 15  I Read in 3 minutes"
            image={"/posts/post3.jpg"}
          />
          <PostsCatd
            title="Best Houseplants Room by Room"
            subtitle="The benefits of houseplants are endless. In addition to.."
            data="September 15  I Read in 2 minutes"
            image={"/posts/post4.jpg"}
          />
        </div>
      </Container>
    </section>
  );
}
